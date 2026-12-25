import ClientSideError from "../exceptions/ClientSideError.mjs";
import { getProductsByCollection, getProductsByName } from "../services/products.mjs";
import { resolveResponse } from "../utils.mjs";

/** @returns {import("./type.mjs").RouteConfig[]} */
export default (db) => [
  {
    method: "GET",
    endpoint: "/product_collections/:collectionSlug",
    middlewares: [],

    /** @type {import("express").RequestHandler} */
    handler: async (req, res, next) => {
      if (!req.params.collectionSlug) {
        throw new ClientSideError("REQUIRED_COLLECTION_NAME")
      };

      const products = getProductsByCollection(req, db);

      return resolveResponse({
        res: res,
        type: "success",
        status: products.length > 0 ? 200 : 204,
        values: {
          total: products.length,
          products: products
        }
      });
    },
  },

  {
    method: "GET",
    endpoint: "/products",
    middlewares: [],

    /** @type {import("express").RequestHandler} */
    handler: async (req, res, next) => {
      if (!req.query.name) {
        throw new ClientSideError("REQUERID_PRODUCT_NAME")
      };

      const products = getProductsByName(req, db);

      return resolveResponse({
        res: res,
        type: "success",
        status: products.length > 0 ? 200 : 204,
        values: {
          total: products.length,
          products: products
        }
      });
    },
  }
];
