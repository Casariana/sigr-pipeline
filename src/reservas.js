const reservas = [];

function crearReserva({ nombre, fecha, hora, personas, mesa }) {
  if (!nombre || !fecha || !hora || !personas || !mesa) {
    return { ok: false, mensaje: "Datos incompletos" };
  }
  if (personas < 1 || personas > 12) {
    return { ok: false, mensaje: "Número de personas inválido" };
  }
  const conflicto = reservas.find(
    (r) => r.fecha === fecha && r.hora === hora && r.mesa === mesa
  );
  if (conflicto) {
    return { ok: false, mensaje: "Mesa no disponible en ese horario" };
  }
  const reserva = { id: reservas.length + 1, nombre, fecha, hora, personas, mesa };
  reservas.push(reserva);
  return { ok: true, reserva };
}

function consultarDisponibilidad(fecha, hora, mesa) {
  const ocupada = reservas.some(
    (r) => r.fecha === fecha && r.hora === hora && r.mesa === mesa
  );
  return { disponible: !ocupada };
}

function listarReservas() {
  return [...reservas];
}

function _reset() {
  reservas.length = 0;
}

module.exports = { crearReserva, consultarDisponibilidad, listarReservas, _reset };
