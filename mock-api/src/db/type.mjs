/** 
 * @typedef {object} Product
 * @property {object} identify
 * @property {string} identify.id
 * @property {string} identify.sku
 * @property {string} identify.name
 * @property {string} identify.slug
 * @property {object} price
 * @property {number} price.current
 * @property {number} price.previous
 * @property {object} media
 * @property {object} media.images
 * @property {string} media.images.main
 * @property {string[]} media.images.alt
 * @property {object[]} media.labels
 * @property {string} media.labels.text
 * @property {string} media.labels.color
 * @property {object} attributes
 * @property {object} attributes.weight
 * @property {number} attributes.weight.value
 * @property {string} attributes.weight.unit
 * @property {object} attributes.size
 * @property {number} attributes.size.value
 * @property {string} attributes.size.unit
 * @property {string[]} attributes.materials
 */

/**
 * @typedef {object} Conversation
 * @property {string} id
 * @property {string} createAt
 * @property {string} expires
 */

/**
 * @typedef {import('lowdb').LowdbSync<{'products': Product[], 'conversations': Conversation[]}} Database
 */

export {}