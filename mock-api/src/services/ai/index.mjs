import clientsRegistry from "../../clients/registry.mjs";
import agentsRegister from "./core/registry.mjs";

const conversationCookieName = "ai_conversation";
const conversationLifetimeMs = 30 * 60 * 1000;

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
      expires: getExpTime(),
      createAt: createdAt.toISOString(),
    })
    .write();

  return convId;
}

/**
 * @param {import("../../db/type.mjs").Database} db
 * @param {string} convId 
 */
export function updateConversation(db, convId) {
  const conv = db.get("conversations").find(
    conv => conv.id === convId
  ).value();

  if (conv) {
    conv.expires = getExpTime();
    db.write();
  }
}

const getExpTime = () => new Date(
  new Date().getTime() + conversationLifetimeMs
).toISOString()


/**
 * @param {import("express").Request} req
 * @param {import("../../db/type.mjs").Database} db
 * @param {import("express").Response} res
 * @returns {Promise<void>}
 */
export async function handleConversation(req, db, res) {
  res.locals.convId = req.cookies[conversationCookieName];

  const conversation = res.locals.convId
    ? db.get("conversations")
      .find({ id: res.locals.convId })
      .value()
    : null;

  if (conversation && Date.parse(conversation.expires) > Date.now()) {
    res.locals.convId = conversation.id;
    updateConversation(db, res.locals.convId);
    createConversationCookie(res, res.locals.convId);

  } else {
    res.locals.convId = await saveConversation(db);
    createConversationCookie(res, res.locals.convId);
  }
}

/**
 * @returns {Promise<string>}
 */
async function createConversation() {
  const client = clientsRegistry.get("openai");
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
    throw new Error("No agent associeted with key", agentKey);
  };

  const result = await agent.createResponse(
    res.locals.convId, [{
      type: "input_text",
      content: req.body.usrMessage
    }]
  );

  return result;
}
