import { DronesMemoryDao } from "./drones/drones.memory.dao.js";
import { ZonasMemoryDao } from "./zonas/zonas.memory.dao.js";

// Factory de DAOs: único lugar que conoce las implementaciones concretas de persistencia.
// Hoy solo hay memoria (aclaración 5); sumar otra persistencia no cambia a quienes usan los DAO.
export const createDaos = () => ({
  dronesDao: new DronesMemoryDao(),
  zonasDao: new ZonasMemoryDao(),
});

export default createDaos;
