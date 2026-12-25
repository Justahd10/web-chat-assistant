import agentsConfig from "../services/ai/core/config.mjs";
import clientsConfig from "../clients/config.mjs";
import setUpClients from "./clients-setup.mjs";
import setUpAgents from "./agents-setup.mjs";
import setUpServer from "./server-setup.mjs";
import setUpDabase from "./database-setup.mjs";
import createConvCleanUpWorker from "../workers/conv-cleanup.mjs";

export default function main() {
  // Clients setting
  setUpClients(clientsConfig);

  // Agents creation
  setUpAgents(agentsConfig());

  // Resource collections setting
  setUpDabase();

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