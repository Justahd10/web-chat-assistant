import jsonschema from "jsonschema";
import { callAgent } from "./agent-request.mjs";

/**
 * @param {import("openai").OpenAI.Responses.Response} response
 * @returns {import("../type.mjs").ResolvedOutput}
 */
export function resolveOutput(response) {
  /** @type {import("../type.mjs").ResolvedOutput} */
  const result = { type: undefined, id: null, data: null, name: null };

  const responseMatch = response.output.find(
    (responseItem) =>
      responseItem.type === "message" || responseItem.type === "function_call",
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
 * @param {import("../type.mjs").OutputState} outputErr
 * @returns {object | null}
 */
export function validateJsonSchema(schema, target, outputErr) {
  try {
    const output = JSON.parse(target);
    const result = jsonschema.validate(output, schema);

    if (!result.valid) {
      throw Error(result.errors[0].message);
    }

    outputErr.valid = true;
    return output;
  } catch (error) {
    outputErr.valid = false;
    outputErr.details = error instanceof Error ? error.message : String(error);

    return null;
  }
}

/**
 * @param {{
 *   outputText: string | null,
 *   convId: string,
 *   outputFormat: import("openai").OpenAI.Responses.ResponseFormatTextConfig | undefined,
 *   totalCalls: import("../type.mjs").TotalCalls,
 *   requestConfig: import("./type.mjs").AgentRequestConfig
 * }} config
 * @returns {Promise<object | null>}
 */

export async function handleOutputText({
  outputText,
  convId,
  outputFormat,
  totalCalls,
  requestConfig,
}) {
  if (!outputFormat || !("schema" in outputFormat)) {
    throw new Error("A JSON Schema output format must be configured.");
  }

  requestConfig.outputErr.type = "text";
  let structuredOutput = validateJsonSchema(
    outputFormat.schema,
    outputText,
    requestConfig.outputErr,
  );

  while (!requestConfig.outputErr.valid) {
    if (totalCalls.textFix >= 2) {
      throw new Error("Max output text fix attempts");
    }

    const response = await callAgent({
      requestConfig,
      inputs: [],
      convId,
    });
    const resolvedOutput = resolveOutput(response);

    if (resolvedOutput.type !== "message") {
      throw new Error("Model did not return corrected output text.");
    }

    structuredOutput = validateJsonSchema(
      outputFormat.schema,
      resolvedOutput.data,
      requestConfig.outputErr,
    );
    totalCalls.textFix += 1;
  }

  return structuredOutput;
}
