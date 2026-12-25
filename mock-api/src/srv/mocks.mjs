import agentRoutes from "../routes/ai.mjs"
import productsRoutes from "../routes/products.mjs";

/**
 * @typedef {object} srvConfig
 * @property {string} port
 * @property {string} hostname
 * @property {import("../routes/type.mjs").RouteConfig[]} domainServices
 */

/** @type {Record<string, srvConfig>} */
export default {
  "srv1": {
    port: "3000",
    hostname: "localhost",
    domainServices: [
      ["conversations.json", agentRoutes]
    ]
  },
  "srv2": {
    port: "3001",
    hostname: "localhost",
    domainServices: [
      ["products.json", productsRoutes]
    ]
  }
}
