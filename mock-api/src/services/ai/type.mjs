/**
 * @typedef {object} UserInput
 * @property {string | null} message
 * @property {string | null} fileSrc
 * @property {string | null} audioSrc
 */

/**
 * @typedef {object} AgentConfig
 * @property {string} key
 * @property {import("../type.mjs").AiAgentInterface} model
 * @property {string[]} tools
 * @property {string} outputName
 * @property {import("openai").OpenAI} client
 */

/**
 * @typedef {object} AiAgentInterface
 * @property {import("openai").OpenAI.ResponsesModel} model
 * @property {string} systemMsg
 */

/**
 * @typedef {object} ResolvedOutput
 * @property {"message" | "function_call" | undefined} type
 * @property {string | null} id
 * @property {string | null} name
 * @property {string | null} data
 */

/**
 * @typedef {object} OutputParseResult
 * @property {boolean} valid
 * @property {string | null} errors
 * @property {object | null} output
 */

/**
 * @typedef {object} ToolSet
 * @property {string} toolName
 * @property {import("openai").OpenAI.Responses.FunctionTool} toolDef
 * @property {(...args: any[]) => unknown} toolFn
 */

/**
 * @typedef {object} OutputState
 * @property {boolean} valid
 * @property {"args" | "text" | null} [type]
 * @property {string | null} [details]
 */

/**
 * @typedef {object} TotalCalls
 * @property {number} tool
 * @property {number} textFix
 */

/**
 * @typedef {object} ResponseCreationResult
 * @property {boolean} success
 * @property {object | null} output
 * @property {string | null} error
 */

export {}