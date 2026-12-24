import { resolveResponse } from '../utils.mjs';

/**
 * @type {import('express').ErrorRequestHandler}
 */
export default (err, req, res, next) => {
  const errType =
  `https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status/`;

  if (err.name === "ClientSideError") {
    return resolveResponse({
      'res': res,
      'type': "error",
      'status': err.status,
      'values': {
        'type': errType + String(err.status),
        'status': err.status,
        'code': err.code,
        'items': err.items
      }
    })
  };

  console.error(err);

  return resolveResponse({
    'res': res,
    'type': "error",
    'status': 500,
    'values': {
      'type': errType + "500",
      'status': 500,
      'code': "INTERNAL_SERVER_ERROR",
      'items': [
        err.name, 
        err.message, 
        err.stack
      ]
    }
  })
}