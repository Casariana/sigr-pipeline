const { crearPedido, actualizarEstado, _reset } = require("../src/pedidos");

describe("Módulo Pedidos", () => {
  beforeEach(() => _reset());

  it("crea pedido con total calculado", () => {
    const result = crearPedido({
      mesa: 3,
      items: [
        { nombre: "Pasta", precio: 15000, cantidad: 2 },
        { nombre: "Jugo", precio: 5000, cantidad: 1 },
      ],
    });
    expect(result.ok).toBe(true);
    expect(result.pedido.total).toBe(35000);
    expect(result.pedido.confirmacion).toMatch(/^PED-/);
  });

  it("actualiza estado del pedido", () => {
    const { pedido } = crearPedido({
      mesa: 1,
      items: [{ nombre: "Sopa", precio: 8000, cantidad: 1 }],
    });
    const result = actualizarEstado(pedido.id, "en_preparacion");
    expect(result.ok).toBe(true);
    expect(result.pedido.estado).toBe("en_preparacion");
  });

  it("rechaza pedido sin items", () => {
    const result = crearPedido({ mesa: 1, items: [] });
    expect(result.ok).toBe(false);
  });
});
