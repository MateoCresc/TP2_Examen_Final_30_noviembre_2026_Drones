import { Router } from "express";
import { createDaos } from "../dao/daoFactory.js";
import { makeHealthRouter } from "../routes/health.routes.js";
import { makeDronesUseCases } from "../usecases/drones/makeDronesUseCases.js";
import { makeDronesController } from "../controllers/drones.controller.js";
import { makeDronesRouter } from "../routes/drones.routes.js";

// Composition Root: único lugar que conoce las implementaciones concretas.
// Orden de armado: DAOs (factory) → casos de uso (makeXxxUseCases) → controladores → routers.
export const buildContainer = () => {
  const { dronesDao, zonasDao } = createDaos();

  const router = Router();
  router.use(makeHealthRouter());

  const dronesController = makeDronesController(makeDronesUseCases({ dronesDao, zonasDao }));
  router.use("/drones", makeDronesRouter(dronesController));

  return { router };
};

export default buildContainer;
