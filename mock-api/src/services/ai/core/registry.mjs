class AgentRegistry {

  constructor() {
    this.agents = new Map();
  }

  /**
   * @param {string} key
   * @returns {import("../core/agent.mjs").default | undefined} 
  */
  get(key) {
    return this.agents.get(key)
  }

  /**
   * @param {import("../core/agent.mjs").default} agent
   * @param {string} key
  */
  add(key, agent) {
    this.agents.set(key, agent)
  }

  /** @param {string} key  */
  remove(key) {
    this.agents.delete(key)
  }
}

export default new AgentRegistry()