import express from "express";
import { buildContainer } from "./container/container.js";
import { logger } from "./middlewares/logger.js";
import { notFound } from "./middlewares/notFound.js";
import { errorHandler } from "./middlewares/errorHandler.js";

// Arma la app Express completa sin escuchar ningún puerto (permite testear con supertest).
export const createApp = ({ log = true } = {}) => {
  const app = express();

  if (log) app.use(logger);
  app.use(express.json());
  const { router } = buildContainer();
  app.use(router);
  app.use(notFound);
  app.use(errorHandler);

  return app;
};

export default createApp;
