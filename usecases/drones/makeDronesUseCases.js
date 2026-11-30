import { reportarUbicacion } from "./reportarUbicacion.js";

// Factory de casos de uso de Drones. Recibe las dependencias por parámetro (inversión de dependencias):
// no conoce las implementaciones concretas de los DAO. `ahora` permite fijar la fecha en los tests.
export const makeDronesUseCases = ({ dronesDao, zonasDao, ahora = () => new Date() }) => {
  const deps = { dronesDao, zonasDao, ahora };

  return {
    reportarUbicacion: (reporte) => reportarUbicacion(reporte, deps),
  };
};

export default makeDronesUseCases;
