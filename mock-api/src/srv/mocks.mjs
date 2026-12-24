import agentRoutes from "../routes/ai.mjs"
import path from "node:path";
import { fileURLToPath } from "node:url";

const resourceFolder = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..", "db"
);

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
      [path.join(resourceFolder, "conversations.json"), agentRoutes]
    ]
  },
  "srv2": {
    port: "3001",
    hostname: "localhost",
    domainServices: [
      
    ]
  }
}
