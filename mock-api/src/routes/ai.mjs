import {
  generateAgentResponse,
  getConversation,
} from "../services/ai/index.mjs";
import { resolveResponse } from "../utils.mjs";

/** @returns {import("./type.mjs").RouteConfig[]} */
export default (db) => [
  {
    method: "POST",
    endpoint: "/agents/message",
    middlewares: [],

    /** @type {import("express").RequestHandler} */
    handler: async (req, res, next) => {
      // Conversation mapping
      await getConversation(req, db, res);

      // Agent response generation
      const responseResult = await generateAgentResponse(
        res, req, "assistant"
      );

      // Handle generation result
      if (!responseResult.success) {
        return next(new Error(responseResult.error));
      }

      return resolveResponse({
        res: res,
        type: "success",
        status: 201,
        values: responseResult.output,
      });
    },
  },
];
