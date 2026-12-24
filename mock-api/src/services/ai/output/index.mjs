import outputFormats from "./output.json" with { type: "json" };

/** 
 * @param {string} name
 * @returns {import("openai").OpenAI.ResponseFormatJSONSchema}
} */
export default function getOutputFormat(name) {
  const format = outputFormats.find(item => item.name === name)

  if (!format) {
    throw new Error("Not found output format with name", name)
  }

  return format
}