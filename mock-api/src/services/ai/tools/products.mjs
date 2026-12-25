/**
 * @param {{
 *  collectionName: string
 * }} param0 
 * @returns {string}
 */
async function getProductCollection({ collectionName }) {
  try {
    const response = await fetch(
      `http://localhost:3001/product_collections/${collectionName}`
    );
    const data = await response.json();

    handleClientErr(response)

    return JSON.stringify(data);

  } catch (error) {
    return handleReqError(error);
  }
}

/**
 * @param {{
 *  collectionName: string
 * }} param0 
 * @returns {string}
 */
async function getProductsByName({ textSearch }) {
  textSearch = normalizeText(textSearch);

  try {
    const response = await fetch(
      `http://localhost:3001/products?name=${textSearch}`
    );
    const data = await response.json();

    handleClientErr(response);

    return JSON.stringify(data);

  } catch (error) {
    return handleReqError(error);
  }
}

/** @param {Response} response */
function handleClientErr(response) {
  if (!response.ok) {
    throw new Error(data.error.code)
  };
}

/** @param {Error} error */
function handleReqError(error) {
  if (error instanceof TypeError)
    return "Requisição não bem-sucedida: erro de rede"

  return `Requisição não bem-sucedida: ${error.message}`
}

/** @param {string} text */
function normalizeText(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/** @type {import("../type.mjs").ToolSet[]} */
export default [
  {
    toolName: "getProductCollection",
    toolDef: {
      type: "function",
      name: "getProductCollection",
      description: "Buscar produtos na loja através do nome de uma coleção",
      parameters: {
        type: "object",
        properties: {
          collectionName: {
            type: "string",
            description: "Valor do slug de um produto da loja",
          }
        },
        required: [
          "collectionName"
        ],
        additionalProperties: false
      },
      strict: true
    },
    toolFn: getProductCollection
  },
  {
    toolName: "getProductsByName",
    toolDef: {
      type: "function",
      name: "getProductsByName",
      description: "Buscar produtos de uma loja através de termos livres de pesquisa",
      parameters: {
        type: "object",
        properties: {
          textSearch: {
            type: "string",
            description: "Termos livres de pesquisa",
          }
        },
        required: [
          "textSearch"
        ],
        additionalProperties: false
      },
      strict: true
    },
    toolFn: getProductsByName
  }
]
