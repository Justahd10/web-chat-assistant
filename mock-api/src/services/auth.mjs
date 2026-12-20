import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

/** @type {import('../type').QueryHandler} */
export function getUsrByEmail(db, req, res) {
  res.locals.usrRaw = db.get("users")
    .find(usr => usr.identify.email === req.body.email)
    .value();
};

/**
 * 
 * @param {import("../type").Database} db 
 * @param {import("express").Response} res 
 */
export function getUsrById(db, res) {
  res.locals.usrRaw = db
    .get("users")
    .find(usr => usr.identify.id === res.locals.userId)
    .value()
}

/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
export function verifyUsrPass(req, res) {
  return bcrypt.compareSync(
    req.body.password,
    res.locals.usrRaw.identify.password
  );
};

/**
 * @param {"access" | "refresh"} type
 * @param {import("express").Response} res
 * @returns {string}
 */
export function createAuthToken(type, res) {
  const exp = type === "access" ?
    60 * 15 : 60 * 30;

  return jwt.sign(
    {
      'sub': res.locals.usrRaw.identify.id,
      'role': res.locals.usrRaw.identify.role
    },
    process.env.JWT_SECRET,
    {
      'issuer': process.env.JWT_ISSUER,
      'expiresIn': exp
    }
  )
}

/**
 * @param {"access" | "refresh"} type
 * @param {import("express").Response} res
 * @param {string} token
 */
export function createAuthCookie(type, res, token) {
  const exp = type === "access" ?
    1000 * 60 * 15 : 1000 * 60 * 30;

  res.cookie(type, token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: exp
  })
}