/**
 * @param {{
 *   requestConfig: import("./type.mjs").AgentRequestConfig,
 *   inputs: import("./type.mjs").AgentInput[],
 *   convId: string
 * }} config
 * @returns {Promise<import("openai").OpenAI.Responses.Response>}
 */
export async function callAgent({ requestConfig, inputs, convId }) {
  const resolvedInputs = requestConfig.outputErr.valid
    ? inputs
    : resolveCorrectionInput(requestConfig.outputErr);

  return requestConfig.client.responses.create({
    model: requestConfig.model,
    input: resolveInput(resolvedInputs),
    instructions: requestConfig.systemMsg,
    text: requestConfig.outputFormat
      ? { format: requestConfig.outputFormat }
      : undefined,
    conversation: convId,
    tools: requestConfig.tools.map(({ toolDef }) => toolDef),
    parallel_tool_calls: false,
  });
}

/**
 * @param {import("../type.mjs").OutputState} outputErr
 * @returns {import("./type.mjs").AgentInput[]}
 */
function resolveCorrectionInput(outputErr) {
  return [
    {
      type: "fix",
      content:
        outputErr.type === "args"
          ? `Formato de argumentos inválidos: ${outputErr.details}`
          : `Formato de resposta inválido: ${outputErr.details}`,
    },
  ];
}

/**
 * @param {import("./type.mjs").AgentInput[]} inputs
 * @returns {import("openai").OpenAI.Responses.ResponseInputItem[]}
 */
function resolveInput(inputs) {
  const userInput = [
    {
      role: "user",
      content: [],
    },
  ];

  for (const input of inputs) {
    if (input.type === "function_call_output")
      return [
        {
          type: input.type,
          call_id: input.content.callId,
          output: input.content.output,
        },
      ];

    if (input.type === "fix")
      return [
        {
          role: "system",
          content: [
            {
              type: "input_text",
              text: input.content,
            },
          ],
        },
      ];

    userInput[0].content.push(resolveInputFormat(input));
  }

  return userInput;
}

/**
 * @param {import("./type.mjs").AgentInput} input
 * @returns {import("openai").OpenAI.Responses.ResponseInputItem}
 */
function resolveInputFormat(input) {
  const formats = {
    input_text: "text",
    input_image: "image_url",
    input_file: "file_url",
  };

  return {
    type: input.type,
    [formats[input.type]]: input.content,
  };
}
