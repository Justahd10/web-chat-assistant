const responseInterceptors ={
  /**
   * @param {Response} res
   */
  'logResponse': async (res)=> {},
};


/**
 * @param {Response} res
 * @param {function[]} interceptors
 * @returns {object}
 */
export default function appendResponseInterceptors(res, interceptors){
  // 1. Starts initial request result format
  let result = {};

  // 2. Interceptors injection
  if (interceptors.length > 0){
    interceptors.forEach(interceptor=>{
      const update = responseInterceptors[interceptor](res)
      
      // asynchronous functions dont returns update
      result = {
        ...result, 
        ...(update && update)
      }
    })
  };

  // 3. Update data
  return result
}