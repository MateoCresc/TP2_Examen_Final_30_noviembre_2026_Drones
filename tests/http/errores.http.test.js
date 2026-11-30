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
});
