const pedidos = [];
let contador = 1;

const ESTADOS = ["pendiente", "en_preparacion", "listo", "entregado"];

function crearPedido({ mesa, items }) {
  if (!mesa || !items || items.length === 0) {
    return { ok: false, mensaje: "Pedido inválido" };
  }
  const total = items.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
  const pedido = {
    id: contador++,
    mesa,
    items,
    total,
    estado: "pendiente",
    confirmacion: `PED-${contador - 1}-${Date.now()}`,
  };
  pedidos.push(pedido);
  return { ok: true, pedido };
}

function actualizarEstado(id, nuevoEstado) {
  if (!ESTADOS.includes(nuevoEstado)) {
    return { ok: false, mensaje: "Estado no válido" };
  }
  const pedido = pedidos.find((p) => p.id === id);
  if (!pedido) {
    return { ok: false, mensaje: "Pedido no encontrado" };
  }
  pedido.estado = nuevoEstado;
  return { ok: true, pedido };
}

function listarPedidos() {
  return [...pedidos];
}

function _reset() {
  pedidos.length = 0;
  contador = 1;
}

module.exports = { crearPedido, actualizarEstado, listarPedidos, _reset };
