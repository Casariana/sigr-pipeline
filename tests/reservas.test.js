const {
  crearReserva,
  consultarDisponibilidad,
  _reset,
} = require("../src/reservas");

describe("Módulo Reservas", () => {
  beforeEach(() => _reset());

  it("crea reserva válida", () => {
    const result = crearReserva({
      nombre: "Juan",
      fecha: "2026-06-01",
      hora: "19:00",
      personas: 4,
      mesa: 5,
    });
    expect(result.ok).toBe(true);
    expect(result.reserva.mesa).toBe(5);
  });

  it("rechaza mesa ocupada", () => {
    crearReserva({
      nombre: "Juan",
      fecha: "2026-06-01",
      hora: "19:00",
      personas: 4,
      mesa: 5,
    });
    const result = crearReserva({
      nombre: "Ana",
      fecha: "2026-06-01",
      hora: "19:00",
      personas: 2,
      mesa: 5,
    });
    expect(result.ok).toBe(false);
  });

  it("consulta disponibilidad", () => {
    expect(consultarDisponibilidad("2026-06-01", "20:00", 3).disponible).toBe(true);
  });
});
