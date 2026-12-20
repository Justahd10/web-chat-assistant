import adapters from "./services/adapters";

/** @param {Response} res */
async function handleResData(res){
  let textData = await res.text();

  if (textData === "") return null;

  try {
    return JSON.parse(textData);

  } catch(err){
    return textData
  }
};

/**
 * @param {import("../../type.js").ReqResultInterface} reqResult
 * @param {string} service 
 * @param {Response} res 
 */
export default async function handleResStatus(reqResult, service, res){
  let resPayload = await handleResData(res);

  if (
    resPayload && 
    !['resource', 'auth'].includes(service)
  ){
    resPayload = adapters[service](resPayload);
  }
  
  if (!res.ok){
    reqResult.success = false;

    reqResult.error = resPayload?
    resPayload.error : { 'code': "UNSUCCESSFUL" };

  } else {
    if (resPayload) reqResult.data = resPayload.data;
  };
};