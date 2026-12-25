import path from "path";
import fs from "fs"
import jsonServer from "json-server"

const dirFiles = fs.readdirSync(
  path.join(import.meta.dirname, "collections")
);
const resourceFiles = dirFiles.filter(file => 
  !file.includes("example") && 
  file !== import.meta.filename && file !== "type.mjs"
);

class ResourceRegistry {

  constructor() {
    this.collections = new Map();
  }

  /**
   * @param {string} resourceName
   * @returns {void}
   */
  add(resourceName) {
    if (resourceFiles.includes(resourceName)) {
      this.collections.set(
        resourceName,
        jsonServer.router(
          path.join(import.meta.dirname, "collections", resourceName)
        ).db
      )
    } else {
      throw new Error(
        `Resource name ${resourceName} canot be registered into Database`
      )
    }
  }

  /**
   * @param {string} resourceName
   * @returns {import("./type.mjs").ResourceCollection} 
   */
  get(resourceName) {
    if (resourceFiles.includes(resourceName)) {
      return this.collections.get(resourceName);
    } else {
      throw new Error(
        `Resource name ${resourceName} not exist into Database`
      )
    };
  }
}

export default new ResourceRegistry