import { describe, it, expect } from "vitest";
import { makeDronesUseCases } from "../../../../usecases/drones/makeDronesUseCases.js";
import { DronesMemoryDao } from "../../../../dao/drones/drones.memory.dao.js";
import { ZonasMemoryDao } from "../../../../dao/zonas/zonas.memory.dao.js";

const armar = (ahora) =>
  makeDronesUseCases({ dronesDao: new DronesMemoryDao(), zonasDao: new ZonasMemoryDao(), ahora });

describe("listarDrones", () => {
  it("devuelve una lista vacía si no hay drones", async () => {
    expect(await armar().listarDrones()).toEqual([]);
  });

  it("lista todos los drones con su última posición, altura y fecha de actualización", async () => {
    let fecha = new Date("2026-11-30T22:00:00.000Z");
    const useCases = armar(() => fecha);
    await useCases.reportarUbicacion({ id: "DRN105", latitud: -34.7, longitud: -58.5, altura: 45 });
    await useCases.reportarUbicacion({ id: "DRN200", latitud: -34.6, longitud: -58.4, altura: 10 });
    fecha = new Date("2026-11-30T23:00:00.000Z");
    await useCases.reportarUbicacion({ id: "DRN105", latitud: -34.6037, longitud: -58.3816, altura: 60 });

    expect(await useCases.listarDrones()).toEqual([
      { id: "DRN105", latitud: -34.6037, longitud: -58.3816, altura: 60, fechaActualizacion: "2026-11-30T23:00:00.000Z" },
      { id: "DRN200", latitud: -34.6, longitud: -58.4, altura: 10, fechaActualizacion: "2026-11-30T22:00:00.000Z" },
    ]);
  });

  it("no incluye reportes rechazados por validación", async () => {
    const useCases = armar();
    await useCases.reportarUbicacion({ id: "MAL", latitud: 0, longitud: 0, altura: 0 });

    expect(await useCases.listarDrones()).toEqual([]);
  });
});
