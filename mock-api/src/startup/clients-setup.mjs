import clientRegistry from "../clients/registry.mjs";

/**
 * @param {import("../clients/type.mjs").ClientConfig[]} configs
 * @returns {void}
 */
export default function setUpClients(configs) {
  configs.forEach(cfg => {
    console.log(`Setting client ${cfg.key}...`);
    const client = cfg.clientFn(cfg.details);

    clientRegistry.add(cfg.key, client)
  })
}