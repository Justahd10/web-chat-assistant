import clientRegistry from "../../../clients/registry.mjs"

export default () => [
  {
    key: "assistant",
    model: "gpt-6-luna",
    tools: [
      "getProductCollection"
    ],
    outputName: "assistant_response",
    client: clientRegistry.get("openai")
  }
]