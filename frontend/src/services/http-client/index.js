import { handleReqConf, resolveReqFormat } from "./request-builder";
import handleResStatus from "./response-handler";
import appendRequestInterceptors from "./interceptors/request-interceptors";
import appendResponseInterceptors from "./interceptors/response-interceptors";

/**
 * @param {import("../../type.js").ReqResultInterface} reqResult
 * @param {Error} err
 */
function handleReqException(reqResult, err){
  reqResult.success = false;

  reqResult.error = (
    err.name === "TypeError" && 
    !navigator.onLine
  )? 
  "FATCH_FAILED" : err.message
}

/**
 * 
 * @param {import("../../type.js").ReqResultInterface} reqResult
 */
export function handleReqResult(reqResult){
  if (!reqResult.success){
    throw new Error(reqResult.error.code, {
      'cause': {
        'type': reqResult.error.type,
        'status': reqResult.error.status,
        'errors': reqResult.error.errors
      }
    });
  }

  return reqResult
}

/**
 * @param {import("../../type.js").ReqInterface} req
 * @returns {Promise<import("../../type.js").ReqResultInterface>}
 */
export default async function request(req) {
  let reqResult = {
    'success': true,
    'timestamp': null,
    'error': null,
    'data': null
  }
  
  try {
    const config = handleReqConf(req);
    const reqFormat = resolveReqFormat(req, config);
   
    appendRequestInterceptors(
      reqFormat, config.interceptors.req
    );

    const res = await fetch(
      reqFormat.url, reqFormat.reqProps
    );
    const resUpdate = appendResponseInterceptors(
      res, config.interceptors.res
    );

    reqResult = {...reqResult, ...resUpdate};

    await handleResStatus(reqResult, req.service, res);

  } catch(err){
    handleReqException(reqResult, err)
  }

  return reqResult
}