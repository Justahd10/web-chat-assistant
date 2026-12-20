/**
 * @typedef {object} RouteConfig
 * @property {string} method
 * @property {string} endpoint
 * @property {Array<import('express').RequestHandler>} middlewares
 * @property {import('express').RequestHandler} handler
 */

/**
 * @typedef {"REQUIRED_LOGIN_DATA" | "INVALID_LOGIN" | "INVALID_ACCESS" |
 * "EMAIL_ALREDY_EXISTS" | "PRODUCT_NOT_FOUND" | "INVALID_ZIP_CODE" |
 * "TOKEN_MISSING" | "USER_NOT_FOUND" | "DISCOUNT_NOT_FOUND"} ClientErrCode
 */

/**
 * @typedef {object} ResponseResolver
 * @property {import('express').Response} res
 * @property {"success" | "error"} [type]
 * @property {number} [status]
 * @property {object | null} [values]
 */

export {}