import { describe, it, expect } from "vitest";
import { distanciaGPS } from "../../../models/geo.js";

describe("distanciaGPS (Haversine)", () => {
  it("devuelve 0 para el mismo punto", () => {
    expect(distanciaGPS(-34.6037, -58.3816, -34.6037, -58.3816)).toBe(0);
  });

  it("un grado de latitud mide aprox. 111.195 m", () => {
    expect(distanciaGPS(0, 0, 1, 0)).toBeCloseTo(111195, 0);
  });

  it("es simétrica", () => {
    const ida = distanciaGPS(-34.6037, -58.3816, -34.6060, -58.385);
    const vuelta = distanciaGPS(-34.6060, -58.385, -34.6037, -58.3816);
    expect(ida).toBeCloseTo(vuelta, 6);
  });
});
