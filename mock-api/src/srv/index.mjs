import jsonServer from "json-server";
const server = jsonServer.create();
import cookieParser from "cookie-parser";
import cors from "cors";

export default class Server {
  /**
   * @param {string} port
   * @param {string} hostname
   */
  constructor(port, hostname) {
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
   * @param {string} resourcePath
   * @param {import('./type').RouteConfig[]} routesConfig
   */
  setDomainRoutes(resourcePath, routesConfig) {
    // Set resource
    const routes = routesConfig(
      jsonServer.router(resourcePath).db
    );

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
   * @param {string} name 
   */
  setResource(name) {
    this.srv.use(jsonServer.router(name));
  }

  /** @type {import("express").ErrorRequestHandler} */
  setErrHandler(handlerFn) {
    this.srv.use(handlerFn);
  }

  run() {
    this.srv.listen(this.port, this.hostname, () => {
      console.log("Server hosted in", this.hostname, "listening on port", this.port);
    })
  }
}