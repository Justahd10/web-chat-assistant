import ClientSideError from "../exceptions/ClientSideError.mjs";
import jwt from "jsonwebtoken";

/** @type {import("express").RequestHandler} */
export function verifyCreds(req, res, next) {
  if (!req.body.email || !req.body.password) {
    next(new ClientSideError("REQUIRED_LOGIN_DATA"));
  }

  next();
}

/** @type {import("express").RequestHandler} */
export function verifyAccessToken(req, res, next) {
  const accessToken = req.cookies.access;

  if (accessToken) {

    try {
      const decoded = jwt.verify(accessToken, process.env.JWT_SECRET, {
        'issuer': process.env.JWT_ISSUER,
      });

      res.locals.userId = decoded.sub;
      next();

    } catch (error) {
      if (error.name === "JsonWebTokenError") {
        next(new ClientSideError("INVALID_ACCESS"));
      }
    }

  } else {
    next(new ClientSideError("TOKEN_MISSING"));
  }
}
