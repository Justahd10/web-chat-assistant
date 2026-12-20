import ClientSideError from "../exceptions/ClientSideError.mjs";
import { resolveResponse } from "../utils.mjs";
import { verifyCreds } from "../middlewares/auth.mjs";
import {
  getUsrByEmail,
  verifyUsrPass,
  createAuthToken,
  createAuthCookie,
} from "../services/auth.mjs";

/** @returns {import("../routes/type.mjs").RouteConfig[]} */
export default (db) => [
  {
    method: "POST",
    endpoint: "/auth/login",
    middlewares: [verifyCreds],

    /** @type {import('express').RequestHandler} */
    handler: (req, res, next) => {
      const locals = res.locals;

      try {
        getUsrByEmail(db, req, res);

        if (!locals.usrRaw) {
          throw new ClientSideError("INVALID_LOGIN");
        }

        if (!verifyUsrPass(req, res)) {
          throw new ClientSideError("INVALID_LOGIN");
        }

        createAuthCookie("access", res, createAuthToken("access", res));

        if (req.body.remember) {
          createAuthCookie("refresh", res, createAuthToken("refresh", res));
        }

        return resolveResponse({
          type: "success",
          res: res,
          status: 200,
        });
      } catch (error) {
        return next(error);
      }
    },
  },
];
