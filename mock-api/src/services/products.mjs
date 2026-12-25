/**
 * @param {import("express").Request} req 
 * @param {import("../db/type.mjs").Database} db
 * @returns {import("../db/type.mjs").Product[] | []}
 */
export function getProductsByCollection(req, db) {
  const collectionName = req.params.collectionSlug;

  return db.get("products").filter(
    product => product.identify.collection.slug === collectionName
  ).value();
}

/**
 * @param {import("express").Request} req 
 * @param {import("../db/type.mjs").Database} db
 * @returns {import("../db/type.mjs").Product[] | []}
 */
export function getProductsByName(req, db) {
  const name = new RegExp(req.query.name || "", "iu");

  return db.get("products").filter(
    product => name.test(product.identify.slug)
  ).value();
}