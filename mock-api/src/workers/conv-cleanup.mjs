import path from "path"
import jsonServer from "json-server";

export default function createConvCleanUpWorker() {
  const db = jsonServer.router(
    path.join(import.meta.dirname, "..", "db", "collections", "conversations.json")
  ).db;

  // Remove from database
  const cleanUp = setInterval(() => {
    db.get("conversations").filter(conv =>
      new Date(conv.expires).getTime() > Date.now() 
    ).write()
  },
    1000 * 60 * 30
  );

  return cleanUp
}