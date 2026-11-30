import { describe, it, expect } from "vitest";
import request from "supertest";
import { buildTestApp } from "../helpers/buildTestApp.js";

const enHelipuerto = { id: "DRN105", latitud: -34.6037, longitud: -58.3816, altura: 45 };
const lejos = { id: "DRN105", latitud: -34.7, longitud: -58.5, altura: 45 };

describe("POST /drones", () => {
  it("responde 201 con guardado true y alerta null para un dron nuevo lejos de las zonas", async () => {
    const res = await request(buildTestApp()).post("/drones").send(lejos);

    expect(res.status).toBe(201);
    expect(res.body).toEqual({ guardado: true, alerta: null });
  });

  it("responde 200 al actualizar un dron existente", async () => {
    const app = buildTestApp();
    await request(app).post("/drones").send(lejos);

    const res = await request(app).post("/drones").send(lejos);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ guardado: true, alerta: null });
  });

  it("devuelve la alerta con idZona, nombre, distanciaGPS y altura", async () => {
    const res = await request(buildTestApp()).post("/drones").send(enHelipuerto);

    expect(res.status).toBe(201);
    expect(res.body).toEqual({
      guardado: true,
      alerta: { idZona: "Z01", nombre: "Helipuerto", distanciaGPS: 0, altura: 45 },
    });
  });

  it("responde 400 con guardado false si la validación falla", async () => {
    const res = await request(buildTestApp()).post("/drones").send({ ...enHelipuerto, id: "DRN" });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ guardado: false });
  });

  it("responde 400 con guardado false si el JSON está mal formado y no modifica los datos", async () => {
    const app = buildTestApp();
    await request(app).post("/drones").send(lejos);

    const res = await request(app).post("/drones").set("Content-Type", "application/json").send('{"id": ');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ guardado: false });
    expect((await request(app).get("/drones")).body).toMatchObject([lejos]);
  });

  it("responde 400 con guardado false si no hay cuerpo", async () => {
    const res = await request(buildTestApp()).post("/drones");

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ guardado: false });
  });
});

describe("GET /drones", () => {
  it("responde 200 con lista vacía si no hay drones", async () => {
    const res = await request(buildTestApp()).get("/drones");

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("responde 200 con cada dron, su última posición, altura y fecha de actualización", async () => {
    const app = buildTestApp();
    await request(app).post("/drones").send(lejos);
    await request(app).post("/drones").send(enHelipuerto);
    await request(app).post("/drones").send({ id: "DRN200", latitud: -34.6, longitud: -58.4, altura: 10 });

    const res = await request(app).get("/drones");

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
    expect(res.body[0]).toMatchObject(enHelipuerto);
    expect(res.body[1]).toMatchObject({ id: "DRN200", latitud: -34.6, longitud: -58.4, altura: 10 });
    for (const dron of res.body) {
      expect(Object.keys(dron).sort()).toEqual(["altura", "fechaActualizacion", "id", "latitud", "longitud"]);
      expect(Number.isNaN(Date.parse(dron.fechaActualizacion))).toBe(false);
    }
  });
});
