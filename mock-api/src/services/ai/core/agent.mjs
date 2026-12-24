import jsonschema from "jsonschema";
import { OpenAI } from "openai";

/** @typedef {import("openai").OpenAI.Responses.ResponseInputItem} AgentInputItem */

export default class AiAgent {
  #client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  /** @type {import("../type.mjs").OutputState} */
  #outputErr = { valid: true };
  /** @type {import("../type.mjs").TotalCalls} */
  #totalCalls = { tool: 0, textFix: 0 };

  /**
   * @param {{
   *   model: import("openai").OpenAI.ResponsesModel,
   *   systemMsg: string
   * }} config
   */
  constructor({ model, systemMsg }) {
    this.model = model;
    this.systemMsg = systemMsg;
    /** @type {import("../type.mjs").ToolSet[]} */
    this.tools = [];
    /** @type {import("openai").OpenAI.Responses.ResponseFormatTextConfig | undefined} */
    this.outputFormat = undefined;
  }

  /** @param {import("../type.mjs").ToolSet} toolSet */
  addTool(toolSet) {
    this.tools.push(toolSet);
  }

  /**
   * @param {import("openai").OpenAI.Responses.ResponseFormatTextConfig} outputFormat
   */
  addOutputFormat(outputFormat) {
    this.outputFormat = outputFormat;
  }

  /**
   * @param {{
   *   input: AgentInputItem | string | null,
   *   convId: string
   * }} param
   */
  async #callAgent({ input, convId }) {
    if (!this.#outputErr.valid) {
      input = this.#resolveCorrectionInput();
    };

    const response = await this.#client.responses.create({
      model: this.model,
      input: [this.#resolveInputType(input)],
      instructions: this.systemMsg,
      text: this.outputFormat ? { format: this.outputFormat } : undefined,
      conversation: convId,
      tools: this.tools.map(({ toolDef }) => toolDef),
    });

    return response;
  }

  /** @returns {string} */
  #resolveCorrectionInput() {
    return this.#outputErr.type === "args"
      ? `Formato de argumentos inválidos: ${this.#outputErr.details}`
      : `Formato de resposta inválido: ${this.#outputErr.details}`;
  }

  /**
   * @param {AgentInputItem | string | null} input
   * @returns {AgentInputItem | null}
   */
  #resolveInputType(input) {
    if (typeof input === "string") {
      return {
        role: "user",
        content: [{ type: "input_text", text: input }],
      };
    }

    return input;
  }

  /**
   * @param {import("openai").OpenAI.Responses.Response} response
   * @returns {import("../type.mjs").ResolvedOutput}
   */
  #resolveOutput(response) {
    /** @type {import("../type.mjs").ResolvedOutput} */
    const result = { type: undefined, id: null, data: null, name: null };

    const responseMatch = response.output.find(
      (responseItem) =>
        responseItem.type === "message" ||
        responseItem.type === "function_call",
    );

    if (responseMatch) {
      result.type = responseMatch.type;

      if (responseMatch.type === "message") {
        result.id = responseMatch.id;
        result.data = response.output_text;
      } else {
        result.id = responseMatch.call_id;
        result.data = responseMatch.arguments;
        result.name = responseMatch.name;
      }
    }

    return result;
  }

  /**
   * @param {object} schema
   * @param {string} target
   */
  #validateJsonSchema(schema, target) {
    try {
      const output = JSON.parse(target);
      const result = jsonschema.validate(output, schema);

      if (!result.valid) {
        throw Error(result.errors[0].message);
      }

      this.#outputErr.valid = true;
      return output;
    } catch (error) {
      this.#outputErr.valid = false;
      this.#outputErr.details =
        error instanceof Error ? error.message : String(error);

      return null;
    }
  }

  /**
   * @param {string | null} name
   * @param {string | null} toolArgs
   * @param {string | null} callId
   * @param {string} convId
   * @returns {Promise<{ callId: string, output: unknown }>}
   */
  async #handleToolCall(name, toolArgs, callId, convId) {
    if (this.#totalCalls.tool >= 10) {
      throw new Error("Max tool arguments fix attempts");
    }

    let tool = this.tools.find((item) => item.toolName === name);
    if (!tool) {
      throw new Error(`Unknown agent tool: ${name}`);
    }

    this.#outputErr.type = "args";
    let args = this.#validateJsonSchema(tool.toolDef.parameters, toolArgs);
    let currentCallId = callId;

    while (!this.#outputErr.valid) {
      const response = await this.#callAgent({ input: null, convId });
      const resolvedOutput = this.#resolveOutput(response);

      if (resolvedOutput.type !== "function_call") {
        throw new Error("Model did not return a corrected tool call.");
      }

      tool = this.tools.find((item) => item.toolName === resolvedOutput.name);
      if (!tool) {
        throw new Error(`Unknown agent tool: ${resolvedOutput.name}`);
      }

      currentCallId = resolvedOutput.id;
      args = this.#validateJsonSchema(
        tool.toolDef.parameters,
        resolvedOutput.data,
      );
    }

    const output = await tool.toolFn(args);
    this.#totalCalls.tool += 1;

    return { callId: currentCallId, output };
  }

  /**
   * @param {string | null} outputText
   * @param {string} convId
   */
  async #handleOutputText(outputText, convId) {
    if (!this.outputFormat || !("schema" in this.outputFormat)) {
      throw new Error("A JSON Schema output format must be configured.");
    }

    this.#outputErr.type = "text";
    let structuredOutput = this.#validateJsonSchema(
      this.outputFormat.schema,
      outputText,
    );

    while (!this.#outputErr.valid) {
      if (this.#totalCalls.textFix >= 2) {
        throw new Error("Max output text fix attempts");
      }

      const response = await this.#callAgent({
        input: null, 
        convId: convId
      });
      const resolvedOutput = this.#resolveOutput(response);

      if (resolvedOutput.type !== "message") {
        throw new Error("Model did not return corrected output text.");
      }

      structuredOutput = this.#validateJsonSchema(
        this.outputFormat.schema,
        resolvedOutput.data,
      );
      this.#totalCalls.textFix += 1;
    }

    return structuredOutput;
  }

  /**
   * @param {string} convId
   * @param {string} userInput
   * @returns {Promise<import("../type.mjs").ResponseCreationResult>}
   */
  async createResponse(convId, userInput) {
    /** @type {import("../type.mjs").ResponseCreationResult} */
    const result = { success: false, output: null, error: null };

    this.#outputErr = { valid: true };
    this.#totalCalls = { tool: 0, textFix: 0 };

    try {
      const response = await this.#callAgent({
        input: userInput,
        convId,
      });
      let resolvedOutput = this.#resolveOutput(response);
      
      while (resolvedOutput.type === "function_call") {
        const toolResult = await this.#handleToolCall(
          resolvedOutput.name,
          resolvedOutput.data,
          resolvedOutput.id,
          convId,
        );

        const toolResponse = await this.#callAgent({
          input: {
            type: "function_call_output",
            call_id: toolResult.callId,
            output: toolResult.output,
          },
          convId,
        });

        resolvedOutput = this.#resolveOutput(toolResponse);
      }

      result.output = await this.#handleOutputText(
        resolvedOutput.data, convId
      );
      result.success = true;
    } catch (error) {
      result.error = 
        error instanceof Error ? error.message : String(error);
    }

    return result;
  }
}
