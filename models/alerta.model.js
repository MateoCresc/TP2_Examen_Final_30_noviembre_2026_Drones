import { distanciaGPS } from "./geo.js";

export const DISTANCIA_ALERTA_METROS = 120;

const redondear = (metros) => Math.round(metros * 100) / 100;

export const calcularAlerta = (dron, zonas) => {
  const candidatas = zonas
    .map((zona) => ({ zona, distancia: distanciaGPS(dron.latitud, dron.longitud, zona.latitud, zona.longitud) }))
    .filter(({ zona, distancia }) => distancia < DISTANCIA_ALERTA_METROS && dron.altura < zona.alturaMaxima)
    .sort((a, b) => a.distancia - b.distancia);

  if (candidatas.length === 0) return null;

  const { zona, distancia } = candidatas[0];
  return { idZona: zona.idZona, nombre: zona.nombre, distanciaGPS: redondear(distancia), altura: dron.altura };
};

export default calcularAlerta;
