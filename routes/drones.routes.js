import { Router } from "express";

export const makeDronesRouter = (controller) => {
  const router = Router();
  router.get("/", controller.listar);
  router.post("/", controller.reportar);
  return router;
};

export default makeDronesRouter;
