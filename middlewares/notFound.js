import { AppError } from "../errors/AppError.js";

export const notFound = (req, res, next) => {
  next(new AppError("NOT_FOUND", `Ruta no encontrada: ${req.method} ${req.originalUrl}`, 404));
};

export default notFound;
