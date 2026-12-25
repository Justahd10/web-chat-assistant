/** 
 * @typedef {object} ProductIdentify
 * @property {string} id
 * @property {string} sku
 * @property {string} name
 * @property {string} slug
 * @property {object} collection
 * @property {string} collection.name
 * @property {string} collection.slug
 */

/** 
 * @typedef {object} ProductPrice
 * @property {number} current
 * @property {number} previous
 */

/** 
 * @typedef {object} ProductImages
 * @property {string} main
 * @property {string[]} alt
 */

/**
 * @typedef {object} ProductLabel
 * @property {string} text
 * @property {string} color
 */

/**
 * @typedef {object} ProductMedia
 * @property {ProductLabel[]} labels
 * @extends {ProductImages}
 */

/** 
 * @typedef {object} ProductAttributes
 * @property {object} weight
 * @property {number} weight.value
 * @property {string} weight.unit
 * @property {object} size
 * @property {number} size.value
 * @property {string} size.unit
 * @property {string[]} materials
 */

/**
 * @typedef {object} Product
 * @extends {ProductIdentify}
 * @extends {ProductPrice}
 * @extends {ProductMedia}
 * @extends {ProductAttributes}
 */

/**
 * @typedef {object} Conversation
 * @property {string} id
 * @property {string} createAt
 * @property {string} expires
 */

/**
 * @typedef {import("lowdb").LowdbSync<{'products': Product[], 'conversations': Conversation[]}} Database
 */

/**
 * @typedef {ReturnType<typeof jsonServer.router>['db']} ResourceCollection
 */

export {}