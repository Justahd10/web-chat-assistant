import OpenAi from "openai";

/**
 * @param {import("../type.mjs").ClientConfig['details']} config
 */
export default (config) => {
  const client = new OpenAi({ apiKey: config.apiKey });
  
  return client;
}