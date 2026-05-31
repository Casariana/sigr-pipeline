const { login, tienePermiso } = require("../src/auth");

describe("Módulo Autenticación", () => {
  it("autentica usuario admin válido", () => {
    const result = login("admin", "admin123");
    expect(result.ok).toBe(false); // demo: fallo intencional para CI
    expect(result.rol).toBe("administrador");
  });

  it("rechaza credenciales incorrectas", () => {
    const result = login("admin", "wrong");
    expect(result.ok).toBe(false);
  });

  it("valida permisos por rol", () => {
    expect(tienePermiso("administrador", "reportes")).toBe(true);
    expect(tienePermiso("cliente", "reportes")).toBe(false);
  });
});
