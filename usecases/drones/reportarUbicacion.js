import { esReporteValido, crearDron } from "../../models/dron.model.js";
import { calcularAlerta } from "../../models/alerta.model.js";

export const reportarUbicacion = async (reporte, { dronesDao, zonasDao, ahora }) => {
  if (!esReporteValido(reporte)) {
    return { guardado: false };
  }

  const { dron, creado } = await dronesDao.upsert(crearDron(reporte, ahora().toISOString()));
  const alerta = calcularAlerta(dron, await zonasDao.getAll());

  return { guardado: true, alerta, creado };
};

export default reportarUbicacion;
