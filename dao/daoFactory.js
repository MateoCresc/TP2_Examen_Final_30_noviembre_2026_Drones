import { DronesMemoryDao } from "./drones/drones.memory.dao.js";
import { ZonasMemoryDao } from "./zonas/zonas.memory.dao.js";

export const createDaos = () => ({
  dronesDao: new DronesMemoryDao(),
  zonasDao: new ZonasMemoryDao(),
});

export default createDaos;
