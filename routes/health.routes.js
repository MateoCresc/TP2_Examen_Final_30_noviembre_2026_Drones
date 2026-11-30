import { Router } from "express";

export const makeHealthRouter = () => {
  const router = Router();
  router.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
  });
  return router;
};

export default makeHealthRouter;
