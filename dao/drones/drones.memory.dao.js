const copia = (dron) => (dron ? { ...dron } : null);

export class DronesMemoryDao {
  #drones = new Map();

  async getAll() {
    return [...this.#drones.values()].map(copia);
  }

  async getById(id) {
    return copia(this.#drones.get(id));
  }

  async upsert({ id, latitud, longitud, altura, fechaActualizacion }) {
    const creado = !this.#drones.has(id);
    const dron = { id, latitud, longitud, altura, fechaActualizacion };
    this.#drones.set(id, dron);
    return { dron: copia(dron), creado };
  }
}

export default DronesMemoryDao;
