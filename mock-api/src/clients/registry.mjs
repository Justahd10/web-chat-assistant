class ClientRegistry {
  #clients

  constructor() {
    /** @type {Map<string, unknown>} */
    this.#clients = new Map()
  }

  /**
   * @param {string} key 
   * @param {unknown} instance 
   */
  add(key, instance) {
    this.#clients.set(key, instance)
  }

  /**
   * @param {string} key 
   */
  get(key) {
    const clientObj = this.#clients.get(key)

    if (!clientObj) {
      throw new Error(
        `No client object with key ${key}`
      )
    }

    return clientObj
  }
}

export default new ClientRegistry()