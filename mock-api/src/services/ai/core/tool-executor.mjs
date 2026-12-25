import { resolveOutput, validateJsonSchema } from "./agent-response.mjs";
import { callAgent } from "./agent-request.mjs";

/**
 * @param {{
 *   name: string | null,
 *   toolArgs: string | null,
 *   callId: string | null,
 *   convId: string,
 *   tools: import("../type.mjs").ToolSet[],
 *   totalCalls: import("../type.mjs").TotalCalls,
 *   requestConfig: import("./type.mjs").AgentRequestConfig
 * }} config
 * @returns {Promise<{ callId: string | null, output: unknown }>}
 */
export async function handleToolCall({
  name,
  toolArgs,
  callId,
  convId,
  tools,
  totalCalls,
  requestConfig,
}) {
  if (totalCalls.tool >= 10) {
    throw new Error("Max tool arguments fix attempts");
  }

  let tool = tools.find((item) => item.toolName === name);
  if (!tool) {
    throw new Error(`Unknown agent tool: ${name}`);
  }

  requestConfig.outputErr.type = "args";
  let args = validateJsonSchema(
    tool.toolDef.parameters,
    toolArgs,
    requestConfig.outputErr,
  );
  let currentCallId = callId;

  while (!requestConfig.outputErr.valid) {
    const response = await callAgent({
      requestConfig,
      inputs: [],
      convId,
    });
    const resolvedOutput = resolveOutput(response);

    if (resolvedOutput.type !== "function_call") {
      throw new Error("Model did not return a corrected tool call.");
    }

    tool = tools.find((item) => item.toolName === resolvedOutput.name);
    if (!tool) {
      throw new Error(`Unknown agent tool: ${resolvedOutput.name}`);
    }

    currentCallId = resolvedOutput.id;
    args = validateJsonSchema(
      tool.toolDef.parameters,
      resolvedOutput.data,
      requestConfig.outputErr,
    );
  }

  const output = await tool.toolFn(args);
  totalCalls.tool += 1;

  return { callId: currentCallId, output };
}
