/**
 * @typedef {object} ToolInput
 * @property {string} callId
 * @property {string} output
 */

/**
 * @typedef {object} AgentInput
 * @property {"input_text" | "input_image" | "input_file" | "tool" | "fix"} type
 * @property {string | ToolInput} content
 */

/**
 * @typedef {object} AgentRequestConfig
 * @property {import("openai").OpenAI} client
 * @property {import("openai").OpenAI.ResponsesModel} model
 * @property {string} systemMsg
 * @property {import("openai").OpenAI.Responses.ResponseFormatTextConfig | undefined} outputFormat
 * @property {import("../type.mjs").ToolSet[]} tools
 * @property {import("../type.mjs").OutputState} outputErr
 */

export {}