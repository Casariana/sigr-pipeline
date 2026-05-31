const USUARIOS = {
  admin: { password: "admin123", rol: "administrador" },
  mesero1: { password: "mesero123", rol: "mesero" },
  cliente1: { password: "cliente123", rol: "cliente" },
};

function login(usuario, password) {
  const cuenta = USUARIOS[usuario];
  if (!cuenta || cuenta.password !== password) {
    return { ok: false, mensaje: "Credenciales inválidas" };
  }
  return { ok: true, usuario, rol: cuenta.rol };
}

function tienePermiso(rol, accion) {
  const permisos = {
    administrador: ["pedidos", "reservas", "reportes", "menu"],
    mesero: ["pedidos", "reservas"],
    cliente: ["pedidos", "reservas_propias"],
  };
  return (permisos[rol] || []).includes(accion);
}

module.exports = { login, tienePermiso };
