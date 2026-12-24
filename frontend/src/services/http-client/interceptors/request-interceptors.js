const requestInterceptors ={
  /**
   * @param {import('../../../type.js').ReqFormatInterface} req
   */
  'logRequest': async (req)=> {}
};


/**
 * @param {import('../../../type.js').ReqFormatInterface} req
 * @param {function[]} interceptors
 */
export default function appendRequestInterceptors(req, interceptors){
  if (interceptors.length > 0){
    // 1. Interceptors injection
    interceptors.forEach(
      // asynchronous functions dont updates the request format
      interceptor=> requestInterceptors[interceptor](req)
    )
  }
}