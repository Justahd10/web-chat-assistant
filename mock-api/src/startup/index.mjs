import { config } from "dotenv";
import setUpAgents from "./agents-setup.mjs";
import setUpServer from "./server-setup.mjs";
import createConvCleanUpWorker from "../workers/conv-cleanup.mjs";
import agentsConfig from "../services/ai/core/config.json" with { type: "json" };

config();

export default function main() {
  // Agents creation
  setUpAgents(agentsConfig);

  // Application configuration
  const srvName = process.env.SRV_NAME;
  const srv = setUpServer(srvName);

  // Workers initialization
  const interval = createConvCleanUpWorker()

  // Graceful shutdown setting
  process.on("SIGTERM", () => {
    console.log("Closing server...")
    clearInterval(interval)
  });

  // Application run
  srv.run();
}