import { reportarUbicacion } from "./reportarUbicacion.js";
import { listarDrones } from "./listarDrones.js";

export const makeDronesUseCases = ({ dronesDao, zonasDao, ahora = () => new Date() }) => {
  const deps = { dronesDao, zonasDao, ahora };

  return {
    reportarUbicacion: (reporte) => reportarUbicacion(reporte, deps),
    listarDrones: () => listarDrones(deps),
  };
};

export default makeDronesUseCases;
