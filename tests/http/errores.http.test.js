import { describe, it, expect } from "vitest";
import request from "supertest";
import { buildTestApp } from "../helpers/buildTestApp.js";

describe("Manejo de errores HTTP", () => {
  it("responde 404 NOT_FOUND ante una ruta inexistente", async () => {
    const res = await request(buildTestApp()).get("/no-existe");

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe("NOT_FOUND");
    expect(res.body.error.message).toContain("/no-existe");
  });

  it("responde 400 INVALID_JSON ante un cuerpo mal formado", async () => {
    const res = await request(buildTestApp())
      .post("/health")
      .set("Content-Type", "application/json")
      .send('{"id": ');

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("INVALID_JSON");
  });
});
