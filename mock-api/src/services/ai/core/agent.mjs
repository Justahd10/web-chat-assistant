import { callAgent } from "./agent-request.mjs";
import {
  handleOutputText, 
  resolveOutput
} from "./agent-response.mjs";
import { handleToolCall } from "./tool-executor.mjs";

export default class AiAgent {
  /** @type {import("../type.mjs").OutputState} */
  #outputErr = { valid: true };
  /** @type {import("../type.mjs").TotalCalls} */
  #totalCalls = { tool: 0, textFix: 0 };

  /**
   * @param {{
   *   client: import("openai").OpenAI,
   *   model: import("openai").OpenAI.ResponsesModel,
   *   systemMsg: string
   * }} config
   */
  constructor({ client, model, systemMsg }) {
    this.model = model;
    this.systemMsg = systemMsg;
    /** @type {import("../type.mjs").ToolSet[]} */
    this.tools = [];
    /** @type {import("openai").OpenAI.Responses.ResponseFormatTextConfig | undefined} */
    this.outputFormat = undefined;
    this.client = client;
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
   * @param {string} convId
   * @param {import("./type.mjs").AgentInput[]} inputs
   * @returns {Promise<import("../type.mjs").ResponseCreationResult>}
   */
  async createResponse(convId, inputs) {
    /** @type {import("../type.mjs").ResponseCreationResult} */
    const result = { success: false, output: null, error: null };

    this.#outputErr = { valid: true };
    this.#totalCalls = { tool: 0, textFix: 0 };

    /** @type {import("./type.mjs").AgentRequestConfig} */
    const requestConfig = {
      client: this.client,
      model: this.model,
      systemMsg: this.systemMsg,
      outputFormat: this.outputFormat,
      tools: this.tools,
      outputErr: this.#outputErr,
    };

    try {
      const response = await callAgent({
        requestConfig,
        inputs,
        convId,
      });
      let resolvedOutput = resolveOutput(response);

      while (resolvedOutput.type === "function_call") {
        const toolResult = await handleToolCall({
          name: resolvedOutput.name,
          toolArgs: resolvedOutput.data,
          callId: resolvedOutput.id,
          convId,
          tools: this.tools,
          totalCalls: this.#totalCalls,
          requestConfig,
        });

        const toolResponse = await callAgent({
          requestConfig,
          inputs: [
            {
              type: "function_call_output",
              content: {
                callId: toolResult.callId,
                output: toolResult.output,
              },
            },
          ],
          convId,
        });

        resolvedOutput = resolveOutput(toolResponse);
      }

      result.output = await handleOutputText({
        outputText: resolvedOutput.data,
        convId,
        outputFormat: this.outputFormat,
        totalCalls: this.#totalCalls,
        requestConfig,
      });
      result.success = true;
    } catch (error) {
      result.error = 
        error instanceof Error ? error.message : String(error);
    }

    return result;
  }
}
