import resourceRegistry from "../db/registry.mjs";

/**
 * @returns {void}
 */
export default function setUpDabase() {
  [
    "products.json", 
    "conversations.json"
  ].forEach(
    resource => {
      resourceRegistry.add(resource)
      console.log("Added", resource, "resource into database");
    }
  );
}