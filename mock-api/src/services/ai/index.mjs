import OpenAI from "openai";
import agentsRegister from "./core/registry.mjs";

const conversationCookieName = "aiConversation";
const conversationLifetimeMs = 60 * 60 * 1000;

/**
 * @param {import("../../db/type.mjs").Database} db
 * @returns {Promise<string>}
 */
export async function saveConversation(db) {
  const convId = await createConversation();
  const createdAt = new Date();

  db.get("conversations")
    .push({
      id: convId,
      expires: new Date(
        createdAt.getTime() + conversationLifetimeMs,
      ).toISOString(),
      createAt: createdAt.toISOString(),
    })
    .write();

  return convId;
}

/**
 * @param {import("express").Request} req
 * @param {import("../../db/type.mjs").Database} db
 * @param {import("express").Response} res
 * @returns {Promise<void>}
 */
export async function getConversation(req, db, res) {
  res.locals.convId = req.cookies[conversationCookieName];

  const conversation = res.locals.convId
    ? db.get("conversations")
      .find({ id: res.locals.convId })
      .value()
    : null;

  if (conversation && Date.parse(conversation.expires) > Date.now()) {
    res.locals.convId = conversation.id;

  } else {
    res.locals.convId = await saveConversation(db);
    createConversationCookie(res, res.locals.convId);
  }
}

/**
 * @returns {Promise<string>}
 */
async function createConversation() {
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const conv = await client.conversations.create();

  return conv.id;
}

/**
 * @param {import("express").Response} res
 * @param {string} convId
 * @returns {void}
 */
export function createConversationCookie(res, convId) {
  res.cookie(conversationCookieName, convId, {
    httpOnly: true,
    secure: true,
    maxAge: conversationLifetimeMs,
    sameSite: "lax",
  });
}

/**
 * @param {import("express").Response} res
 * @param {import("express").Request} req
 * @param {string} agentKey
 */
export async function generateAgentResponse(res, req, agentKey) {
  const agent = agentsRegister.get(agentKey);

  if (!agent) {
    throw new Error("Not agent associeted with key", agentKey);
  }

  const result = await agent.createResponse(
    res.locals.convId,
    req.body.usrMessage,
  );

  return result;
}
