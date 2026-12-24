import agentsRegister from "../services/ai/core/registry.mjs"
import createAgent from "../services/ai/core/factory.mjs";

/**
 * @param {import("../services/ai/type.mjs").AgentConfig[]} configs
 * @returns {void}
 */
export default function setUpAgents(configs) {
  // Acessa configuração da vez
  configs.forEach(config => {
    // Cria agente
    const agent = createAgent(config);

    // Registra agente
    agentsRegister.add(config.key, agent)
  })

  return agentsRegister 
}