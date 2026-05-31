const { ventasDiarias } = require("../src/reportes");

describe("Módulo Reportes", () => {
  it("calcula ventas diarias", () => {
    const pedidos = [
      { total: 20000 },
      { total: 30000 },
    ];
    const reporte = ventasDiarias(pedidos);
    expect(reporte.cantidadPedidos).toBe(2);
    expect(reporte.totalVentas).toBe(50000);
    expect(reporte.ticketPromedio).toBe(25000);
  });

  it("maneja lista vacía", () => {
    const reporte = ventasDiarias([]);
    expect(reporte.totalVentas).toBe(0);
    expect(reporte.ticketPromedio).toBe(0);
  });
});
