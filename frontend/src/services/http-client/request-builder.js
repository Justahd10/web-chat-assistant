import httpClientConfig from "./config.json";

/**
 * @param {import("../type.js").ReqInterface} req
 * @return {import("../type.js").ReqConfInterface}
 */
export function handleReqConf(req) {
  const service = httpClientConfig[req.service];
  const routeConfig = Object.entries(service.endpoints).find(
    item => (
      new URLPattern(service.baseUrl + item[0]).test(
        service.baseUrl + req.url
      ) &&
      item[1]
    )
  )
  
  if (!routeConfig){
    throw new Error("ENDPOINT_MISMATCH")
  };

  const methodConfig = routeConfig[1][req.method];

  if (!methodConfig){
    throw Error("METHOD_MISMATCH")
  }
  
  return {
    'url': service.baseUrl + req.url,
    'interceptors': methodConfig.interceptors,
    'reqProps': methodConfig.properties
  }
}


/**
 * @param {object} extraProps
 * @param {object} defaultProps
 * @returns {import("../type.js").ReqPropsInterface}
 */
function resolveReqProps(extraProps = {}, defaultProps = {}) {
  const properties = { ...defaultProps };

  for (const [prop, value] of Object.entries(extraProps)) {
    if (prop === 'body' && value instanceof Object) {
      properties.body = JSON.stringify(
        extraProps.body);
    }

    else {
      properties[prop] = {
        ...properties[prop],
        ...extraProps[prop]
      }
    }
  }

  return properties
}

/**
 * @param {import("../type.js").ReqInterface} req
 * @param {import("../type.js").ReqConfInterface} reqConfig
 * @returns {import("../type.js").ReqFormatInterface}
 */
export function resolveReqFormat(req, reqConfig) {
  const { reqProps = {}, qParams } = req.details;
  const props = resolveReqProps(reqProps, reqConfig.reqProps);
  const query = qParams? 
  "?" + new URLSearchParams(qParams).toString() : ""

  return {
    'url': reqConfig.url + query,
    'reqProps': props
  }
}