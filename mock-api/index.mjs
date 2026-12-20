import { config } from "dotenv"
import Server from './src/srv/srv.mjs';
import globalMiddlewares from './src/middlewares/global.mjs';
import handleReqErr from "./src/exceptions/handler.mjs";
import srvMocks from "./src/srv/mocks.mjs";

config()

const srvName = process.env.SRV_NAME;

if (!srvName || !(srvName in srvMocks)) {
  throw new Error(`Invalid server instance: ${srvName}`);
}

const srvConfig = srvMocks[srvName];
const srv = new Server(srvConfig.port, srvConfig.hostname);

srv.setMiddlewares(globalMiddlewares());

srvConfig.domainServices.forEach(
  item => srv.setDomainRoutes(item[0], item[1])
);

srvConfig.domainServices.forEach(
  item => srv.setResource(item[0])
);

srv.setErrHandler(handleReqErr);

srv.run();