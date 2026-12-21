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

}
