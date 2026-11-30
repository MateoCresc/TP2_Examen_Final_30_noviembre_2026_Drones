import express, { Router } from "express";

const jsonInvalidoComoNoGuardado = (err, req, res, next) => {
  if (err?.type === "entity.parse.failed") {
    return res.status(400).json({ guardado: false });
  }
  return next(err);
};

export const makeDronesRouter = (controller) => {
  const router = Router();
  router.get("/", controller.listar);
  router.post("/", express.json(), controller.reportar);
  router.use(jsonInvalidoComoNoGuardado);
  return router;
};

export default makeDronesRouter;
