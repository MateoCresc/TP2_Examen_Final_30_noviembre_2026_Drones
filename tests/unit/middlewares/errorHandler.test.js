import { describe, it, expect, vi } from "vitest";
import { errorHandler } from "../../../middlewares/errorHandler.js";
import { AppError } from "../../../errors/AppError.js";

const mockRes = () => {
  const res = {};
  res.status = vi.fn(() => res);
  res.json = vi.fn(() => res);
  return res;
};

describe("errorHandler", () => {
  it("traduce un AppError a su status y al formato { error: { code, message, details } }", () => {
    const res = mockRes();
    errorHandler(new AppError("ALGO", "falló", 409, [{ field: "x" }]), {}, res, () => {});

    expect(res.status).toHaveBeenCalledWith(409);
    expect(res.json).toHaveBeenCalledWith({ error: { code: "ALGO", message: "falló", details: [{ field: "x" }] } });
  });

  it("traduce un JSON mal formado a 400 INVALID_JSON", () => {
    const res = mockRes();
    errorHandler({ type: "entity.parse.failed" }, {}, res, () => {});

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json.mock.calls[0][0].error.code).toBe("INVALID_JSON");
  });

  it("responde 500 INTERNAL_ERROR ante un error inesperado", () => {
    const res = mockRes();
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    errorHandler(new Error("boom"), {}, res, () => {});
    spy.mockRestore();

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json.mock.calls[0][0].error.code).toBe("INTERNAL_ERROR");
  });
});
