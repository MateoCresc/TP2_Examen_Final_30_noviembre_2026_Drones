import { describe, it, expect } from "vitest";
import { esReporteValido } from "../../../models/dron.model.js";

const valido = { id: "DRN105", latitud: -34.6037, longitud: -58.3816, altura: 45 };

describe("esReporteValido", () => {
  it("acepta un reporte válido", () => {
    expect(esReporteValido(valido)).toBe(true);
  });

  it("acepta altura 0", () => {
    expect(esReporteValido({ ...valido, altura: 0 })).toBe(true);
  });

  it.each([
    ["id con 5 caracteres", { id: "DRN10" }],
    ["id con 7 caracteres", { id: "DRN1055" }],
    ["id con caracteres no alfanuméricos", { id: "DRN-05" }],
    ["id numérico", { id: 123456 }],
    ["latitud como texto", { latitud: "-34.6" }],
    ["longitud como texto", { longitud: "-58.3" }],
    ["latitud NaN", { latitud: Number.NaN }],
    ["latitud fuera de rango", { latitud: 91 }],
    ["longitud fuera de rango", { longitud: -181 }],
    ["altura negativa", { altura: -1 }],
    ["altura como texto", { altura: "45" }],
  ])("rechaza %s", (_, cambio) => {
    expect(esReporteValido({ ...valido, ...cambio })).toBe(false);
  });

  it.each(["id", "latitud", "longitud", "altura"])("rechaza si falta %s", (campo) => {
    const { [campo]: _, ...resto } = valido;
    expect(esReporteValido(resto)).toBe(false);
  });

  it.each([null, undefined, [], "DRN105"])("rechaza un cuerpo que no es objeto (%s)", (body) => {
    expect(esReporteValido(body)).toBe(false);
  });
});
