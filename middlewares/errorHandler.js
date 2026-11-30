import { AppError } from "../errors/AppError.js";

const buildBody = (code, message, details) => {
  const error = { code, message };
  if (details !== undefined) {
    error.details = details;
  }
  return { error };
};

export const errorHandler = (err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json(buildBody(err.code, err.message, err.details));
  }

  if (err?.type === "entity.parse.failed") {
    return res
      .status(400)
      .json(buildBody("INVALID_JSON", "El cuerpo de la petición no es un JSON válido"));
  }

  console.error(err);
  return res
    .status(500)
    .json(buildBody("INTERNAL_ERROR", "Ocurrió un error inesperado en el servidor"));
};

export default errorHandler;
