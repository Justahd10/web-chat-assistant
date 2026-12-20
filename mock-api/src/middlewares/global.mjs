/**
 * @type {import('express').RequestHandler}
 */
function setResFormat(req, res, next) {
  res.locals.payload = {}
  next()
};

/**
 * @type {import('express').RequestHandler}
 */
function setResTimestamp(req, res, next) {
  res.locals.payload.timestamp =
    new Date().toISOString()

  next()
};

/**
 * @returns {import('express').RequestHandler[]}
 */
export default () => [
  setResFormat,
  setResTimestamp
];