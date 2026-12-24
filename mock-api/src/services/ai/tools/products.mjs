function getProductByName({ productName }) {
  return "Nenhum produto encontrado"
}

/** @type {import("../type.mjs").ToolSet[]} */
export default [
  {
    toolName: "getProductByName",
    toolDef: {
      type: "function",
      name: "getOrderTracking",
      description: "Aceder ao rastreamento de um pedido de compra",
      parameters: {
        type: "object",
        properties: {
          productName: {
            type: "string",
            description: "Nome de um produto",
          }
        },
        required: [
          "productName"
        ],
        additionalProperties: false
      },
      strict: true
    },
    toolFn: getProductByName
  }
]
