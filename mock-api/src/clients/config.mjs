import openaiClientFn from "./providers/OpenAi.mjs";
import envSchema from "env-schema";

// Validation schema
const schema = {
  type: 'object',
  required: ['OPENAI_API_KEY'],
  properties: {
    OPENAI_API_KEY: {
      type: 'string'
    }
  },
}

// Parsing
const creds = envSchema({
  schema,
  dotenv: true
})

// Building
/** @type {import("./type.mjs").ClientConfig[]} */
export default [
  {
    key: "openai",
    details: {
      apiKey: creds.OPENAI_API_KEY
    },
    clientFn: openaiClientFn
  }
]