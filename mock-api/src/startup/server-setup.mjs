import createServer from "../srv/index.mjs";
import globalMiddlewares from "../middlewares/global.mjs";
import handleReqErr from "../exceptions/handler.mjs";
import srvMocks from "../srv/mocks.mjs";
import resourceRegistry from "../db/registry.mjs";

/**
 * @param {string} name
 * @returns {Server}
 */
export default function setUpServer(name) {
  // Get server configurations
  const srvConfig = srvMocks[name];

  if (!name || !(name in srvMocks)) {
    throw new Error(`Invalid server instance: ${srvName}`);
  };
  
  const srv = createServer({
    port: srvConfig.port,
    hostname: srvConfig.hostname
  });

  // Application level middlewares
  srv.setMiddlewares(globalMiddlewares());

  // Domain services mapping
  srvConfig.domainServices.forEach(
    item => srv.setDomainRoutes(resourceRegistry.get(item[0]), item[1])
  );

  srvConfig.domainServices.forEach(
    item => srv.setResource(resourceRegistry.get(item[0]))
  );

  // Exceptions handler
  srv.setErrHandler(handleReqErr);

  return srv
}