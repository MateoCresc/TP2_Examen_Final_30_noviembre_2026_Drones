import { Router } from "express";
import { makeHealthRouter } from "../routes/health.routes.js";

// Composition Root: único lugar que conoce las implementaciones concretas.
// Orden de armado: DAOs (factory) → casos de uso (makeXxxUseCases) → controladores → routers.
// Persistencia solo en memoria (aclaración 5 de la consigna).
export const buildContainer = () => {
  const router = Router();
  router.use(makeHealthRouter());

  return { router };
};

export default buildContainer;
