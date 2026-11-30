import { describe, it, expect } from "vitest";
import { DronesMemoryDao } from "../../../dao/drones/drones.memory.dao.js";
import { ZonasMemoryDao } from "../../../dao/zonas/zonas.memory.dao.js";

describe("DronesMemoryDao", () => {
  it("guarda un dron nuevo e informa que fue creado", async () => {
    const dao = new DronesMemoryDao();
    const { dron, creado } = await dao.upsert({ id: "DRN105", latitud: 1, longitud: 2, altura: 3, fechaActualizacion: "f1" });

    expect(creado).toBe(true);
    expect(dron).toEqual({ id: "DRN105", latitud: 1, longitud: 2, altura: 3, fechaActualizacion: "f1" });
  });

  it("con un id existente actualiza posición, altura y fecha sin duplicar", async () => {
    const dao = new DronesMemoryDao();
    await dao.upsert({ id: "DRN105", latitud: 1, longitud: 2, altura: 3, fechaActualizacion: "f1" });
    const { dron, creado } = await dao.upsert({ id: "DRN105", latitud: 4, longitud: 5, altura: 6, fechaActualizacion: "f2" });

    expect(creado).toBe(false);
    expect(dron).toEqual({ id: "DRN105", latitud: 4, longitud: 5, altura: 6, fechaActualizacion: "f2" });
    expect(await dao.getAll()).toHaveLength(1);
  });

  it("devuelve copias, no referencias internas", async () => {
    const dao = new DronesMemoryDao();
    const { dron } = await dao.upsert({ id: "DRN105", latitud: 1, longitud: 2, altura: 3, fechaActualizacion: "f1" });
    dron.altura = 999;

    expect((await dao.getById("DRN105")).altura).toBe(3);
  });
});

describe("ZonasMemoryDao", () => {
  it("lista las 4 zonas hardcodeadas de la consigna", async () => {
    const zonas = await new ZonasMemoryDao().getAll();

    expect(zonas.map((z) => z.idZona)).toEqual(["Z01", "Z02", "Z03", "Z04"]);
    expect(zonas[0]).toEqual({ idZona: "Z01", nombre: "Helipuerto", latitud: -34.6037, longitud: -58.3816, alturaMaxima: 150 });
  });
});
