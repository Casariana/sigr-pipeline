const auth = require("./auth");
const reservas = require("./reservas");
const pedidos = require("./pedidos");
const reportes = require("./reportes");

function getAppInfo() {
  return {
    nombre: "SIGR — Sistema Integral de Gestión de Restaurante",
    version: "1.0.0",
    modulos: ["auth", "reservas", "pedidos", "reportes"],
  };
}

module.exports = {
  auth,
  reservas,
  pedidos,
  reportes,
  getAppInfo,
};

if (require.main === module) {
  console.log(getAppInfo());
}
