// DAO en memoria de Zonas restringidas. El listado es fijo (hardcodeado) y vive en la capa de persistencia,
// como pide la consigna ("ubicar este listado en la capa correspondiente").
const ZONAS = Object.freeze([
  { idZona: "Z01", nombre: "Helipuerto", latitud: -34.6037, longitud: -58.3816, alturaMaxima: 150 },
  { idZona: "Z02", nombre: "Hospital", latitud: -34.606, longitud: -58.385, alturaMaxima: 100 },
  { idZona: "Z03", nombre: "Central eléctrica", latitud: -34.6095, longitud: -58.392, alturaMaxima: 120 },
  { idZona: "Z04", nombre: "Predio de seguridad", latitud: -34.5982, longitud: -58.3731, alturaMaxima: 80 },
]);

export class ZonasMemoryDao {
  async getAll() {
    return ZONAS.map((zona) => ({ ...zona }));
  }
}

export default ZonasMemoryDao;
