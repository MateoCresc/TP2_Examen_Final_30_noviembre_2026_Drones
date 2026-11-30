import { Router } from "express";

// GET /health: sin controlador ni caso de uso porque no tiene lógica de negocio.
export const makeHealthRouter = () => {
  const router = Router();
  router.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
  });
  return router;
};

export default makeHealthRouter;
