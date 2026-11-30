import { Router } from "express";

// Rutas de /drones. Recibe el controlador ya armado desde el contenedor.
export const makeDronesRouter = (controller) => {
  const router = Router();
  router.post("/", controller.reportar);
  return router;
};

export default makeDronesRouter;
