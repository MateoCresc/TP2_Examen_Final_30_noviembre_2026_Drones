import { describe, it, expect } from "vitest";
import { makeDronesUseCases } from "../../../../usecases/drones/makeDronesUseCases.js";
import { DronesMemoryDao } from "../../../../dao/drones/drones.memory.dao.js";
import { ZonasMemoryDao } from "../../../../dao/zonas/zonas.memory.dao.js";

const FECHA = new Date("2026-11-30T22:00:00.000Z");

// Zonas propias del test para controlar distancias (fake con la misma interfaz que el DAO).
const zonasFake = (zonas) => ({ getAll: async () => zonas.map((z) => ({ ...z })) });

const armar = ({ zonasDao = new ZonasMemoryDao(), ahora = () => FECHA } = {}) => {
  const dronesDao = new DronesMemoryDao();
  return { dronesDao, useCases: makeDronesUseCases({ dronesDao, zonasDao, ahora }) };
};

const enHelipuerto = { id: "DRN105", latitud: -34.6037, longitud: -58.3816, altura: 45 };
const lejos = { id: "DRN105", latitud: -34.7, longitud: -58.5, altura: 45 };

describe("reportarUbicacion", () => {
  it("guarda un dron nuevo con su fecha de actualización y sin alerta si está lejos de toda zona", async () => {
    const { dronesDao, useCases } = armar();

    const res = await useCases.reportarUbicacion(lejos);

    expect(res).toEqual({ guardado: true, alerta: null, creado: true });
    expect(await dronesDao.getById("DRN105")).toEqual({ ...lejos, fechaActualizacion: FECHA.toISOString() });
  });

  it("con un id existente actualiza solo posición, altura y fecha", async () => {
    let fecha = FECHA;
    const { dronesDao, useCases } = armar({ ahora: () => fecha });
    await useCases.reportarUbicacion(lejos);
    fecha = new Date("2026-11-30T23:00:00.000Z");

    const res = await useCases.reportarUbicacion(enHelipuerto);

    expect(res.creado).toBe(false);
    expect(await dronesDao.getAll()).toEqual([{ ...enHelipuerto, fechaActualizacion: fecha.toISOString() }]);
  });

  it("genera alerta si está a menos de 120 m y por debajo de la altura máxima", async () => {
    const { useCases } = armar();

    const res = await useCases.reportarUbicacion(enHelipuerto);

    expect(res.alerta).toEqual({ idZona: "Z01", nombre: "Helipuerto", distanciaGPS: 0, altura: 45 });
  });

  it("no genera alerta si la altura es igual a la altura máxima", async () => {
    const { useCases } = armar();

    const res = await useCases.reportarUbicacion({ ...enHelipuerto, altura: 150 });

    expect(res).toMatchObject({ guardado: true, alerta: null });
  });

  it("no genera alerta si está a 120 m o más", async () => {
    // ~133 m al norte del helipuerto (0.0012° de latitud)
    const { useCases } = armar();

    const res = await useCases.reportarUbicacion({ ...enHelipuerto, latitud: -34.6025 });

    expect(res.alerta).toBeNull();
  });

  it("si hay varias coincidencias elige la zona más cercana", async () => {
    const zonasDao = zonasFake([
      { idZona: "ZA", nombre: "Lejana", latitud: -34.6037, longitud: -58.3816, alturaMaxima: 200 },
      { idZona: "ZB", nombre: "Cercana", latitud: -34.6040, longitud: -58.3816, alturaMaxima: 200 },
    ]);
    const { useCases } = armar({ zonasDao });

    // Punto a ~11 m de ZB y ~44 m de ZA
    const res = await useCases.reportarUbicacion({ ...enHelipuerto, latitud: -34.6041 });

    expect(res.alerta.idZona).toBe("ZB");
    expect(res.alerta.distanciaGPS).toBeCloseTo(11.12, 1);
  });

  it("ignora zonas cercanas cuya altura máxima no supera la del dron", async () => {
    const zonasDao = zonasFake([
      { idZona: "ZA", nombre: "Baja", latitud: -34.6037, longitud: -58.3816, alturaMaxima: 30 },
      { idZona: "ZB", nombre: "Alta", latitud: -34.6040, longitud: -58.3816, alturaMaxima: 200 },
    ]);
    const { useCases } = armar({ zonasDao });

    const res = await useCases.reportarUbicacion(enHelipuerto);

    expect(res.alerta.idZona).toBe("ZB");
  });

  it("si la validación falla responde guardado false y no modifica los datos", async () => {
    const { dronesDao, useCases } = armar();
    await useCases.reportarUbicacion(lejos);
    const antes = await dronesDao.getAll();

    const res = await useCases.reportarUbicacion({ ...enHelipuerto, altura: -5 });

    expect(res).toEqual({ guardado: false });
    expect(await dronesDao.getAll()).toEqual(antes);
  });
});
