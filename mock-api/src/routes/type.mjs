/**
 * @typedef {object} RouteConfig
 * @property {string} method
 * @property {string} endpoint
 * @property {Array<import('express').RequestHandler>} middlewares
 * @property {import('express').RequestHandler} handler
 */

/**
 * @typedef {object} ResponseResolver
 * @property {import('express').Response} res
 * @property {"success" | "error"} [type]
 * @property {number} [status]
 * @property {object | null} [values]
 */

export {}