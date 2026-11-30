// DAO en memoria de Drones (aclaración 5: persistencia en RAM).
// Guarda solo el último reporte de cada dron, indexado por id. Devuelve copias, nunca referencias internas.

const copia = (dron) => (dron ? { ...dron } : null);

export class DronesMemoryDao {
  #drones = new Map();

  async getAll() {
    return [...this.#drones.values()].map(copia);
  }

  async getById(id) {
    return copia(this.#drones.get(id));
  }

  // Alta o actualización por id: si existe, se reemplazan posición, altura y fecha.
  async upsert({ id, latitud, longitud, altura, fechaActualizacion }) {
    const creado = !this.#drones.has(id);
    const dron = { id, latitud, longitud, altura, fechaActualizacion };
    this.#drones.set(id, dron);
    return { dron: copia(dron), creado };
  }
}

export default DronesMemoryDao;
