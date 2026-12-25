import jsonServer from "json-server";
import cookieParser from "cookie-parser";
import cors from "cors";

/**
 * @typedef {object} ServerConfig
 * @property {string} port
 * @property {string} hostname
 */

class Server {
  /**
   * @param {ServerConfig & {
   *  server: import("express").Application
   * } config
   */
  constructor({ server, port, hostname }) {
    this.srv = server;
    this.port = port;
    this.hostname = hostname;
  }

  /**
   * @param {import('express').RequestHandler[]} middlewares 
   */
  setMiddlewares(middlewares) {
    this.srv.use(jsonServer.defaults());
    this.srv.use(jsonServer.bodyParser);
    this.srv.use(middlewares);
    this.srv.use(cookieParser());
    this.srv.use(cors({
      origin: "http://localhost:5173",
      credentials: true
    }));
  }

  /**
   * @param {import("../db/type.mjs").ResourceCollection} resource
   * @param {import('./type').RouteConfig[]} routesConfig
   */
  setDomainRoutes(resource, routesConfig) {
    // Set resource
    const routes = routesConfig(resource);

    // Set routes
    routes.forEach(route => {
        this.srv[route.method.toLowerCase()](
          route.endpoint,
          route.middlewares,
          route.handler
        )
    });
  };

  /**
   * @param {import("../db/type.mjs").ResourceCollection} resource
   */
  setResource(resource) {
    this.srv.use(jsonServer.router(resource));
  }

  /** @type {import("express").ErrorRequestHandler} */
  setErrHandler(handlerFn) {
    this.srv.use(handlerFn);
  }

  run() {
    this.srv.listen(this.port, this.hostname, () => {
      console.log(
        "Server hosted in", this.hostname, 
        "listening on port", this.port
      );
    })
  }
}

/**
 * @param {ServerConfig} config 
 */
export default function createServer(config) {
  const server = jsonServer.create();

  return new Server({
    server: server,
    port: config.port,
    hostname: config.hostname
  })
}