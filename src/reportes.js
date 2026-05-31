const { listarPedidos } = require("./pedidos");
const { listarReservas } = require("./reservas");

function ventasDiarias(pedidosLista) {
  const total = pedidosLista.reduce((sum, p) => sum + p.total, 0);
  return {
    cantidadPedidos: pedidosLista.length,
    totalVentas: total,
    ticketPromedio: pedidosLista.length ? total / pedidosLista.length : 0,
  };
}

function resumenOperativo() {
  const pedidosLista = listarPedidos();
  const reservasLista = listarReservas();
  const ventas = ventasDiarias(pedidosLista);
  return {
    pedidos: ventas.cantidadPedidos,
    reservas: reservasLista.length,
    ingresos: ventas.totalVentas,
    ticketPromedio: ventas.ticketPromedio,
  };
}

module.exports = { ventasDiarias, resumenOperativo };
