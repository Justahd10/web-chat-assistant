/**
 * @param {import('./routes/type.mjs').ResponseResolver} param0
 */
export function resolveResponse({ res, type, status, values = null }) {
  switch (type) {

    case "error":
      res.locals.payload.error = values;

      return res.status(status).json(
        res.locals.payload
      );

    case "success":
      res.locals.payload = {
        ...res.locals.payload,
        data: values
      }
  };
  return res.status(status).json(
    res.locals.payload
  );
}
