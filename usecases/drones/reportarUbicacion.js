import { esReporteValido, crearDron } from "../../models/dron.model.js";
import { calcularAlerta } from "../../models/alerta.model.js";

// Caso de uso (punto 1): recibe un reporte, lo valida, guarda o actualiza el dron y calcula la alerta.
// Si la validación falla no toca los datos y devuelve { guardado: false }.
// `creado` le indica al controlador si fue alta (201) o actualización (200); no forma parte del cuerpo.
export const reportarUbicacion = async (reporte, { dronesDao, zonasDao, ahora }) => {
  if (!esReporteValido(reporte)) {
    return { guardado: false };
  }

  const { dron, creado } = await dronesDao.upsert(crearDron(reporte, ahora().toISOString()));
  const alerta = calcularAlerta(dron, await zonasDao.getAll());

  return { guardado: true, alerta, creado };
};

export default reportarUbicacion;
