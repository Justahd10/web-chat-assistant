/**
 * @typedef {object} ResultErrorInterface
 * @property {string} type
 * @property {number} status
 * @property {string} code
 * @property {unknown[] | null} errors
 */

/**
 * @typedef {object} ReqResultInterface
 * @property {boolean} success
 * @property {string | null} timestamp
 * @property {ResultErrorInterface | string | null} error
 * @property {Record<string, unknown> | null} data
 */

/**
 * @typedef {object} ReqInterface
 * @property {string} url
 * @property {"GET" | "POST" | "PATCH" | "DELETE"} method
 * @property {string} service
 * @property {{reqProps: object, qParams: object}} details
 */

/**
 * @typedef {object} ReqPropsInterface
 * @property {object} headers
 * @property {object | string} body
 * @property {string} credentials
 */

/**
 * @typedef {object} ReqConfInterface
 * @property {string} url
 * @property {ReqPropsInterface} reqProps
 * @property {{req: string[], res: string[]}} interceptors
 */

/**
 * @typedef {object} ReqFormatInterface
 * @property {string} url
 * @property {ReqPropsInterface} reqProps
 */

export {};