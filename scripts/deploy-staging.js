const fs = require("fs");
const path = require("path");

const stagingDir = path.join(__dirname, "..", "staging");
const distDir = path.join(__dirname, "..", "dist");

console.log("=== ETAPA DEPLOY: Despliegue a Staging (simulado) ===");

if (!fs.existsSync(distDir)) {
  console.error("ERROR: No existe dist/. Ejecutar npm run build primero.");
  process.exit(1);
}

if (!fs.existsSync(stagingDir)) {
  fs.mkdirSync(stagingDir, { recursive: true });
}

const archivos = fs.readdirSync(distDir);
for (const archivo of archivos) {
  fs.copyFileSync(path.join(distDir, archivo), path.join(stagingDir, archivo));
}

const deployLog = {
  entorno: "staging",
  url: "https://staging.sigr-restaurante.local",
  timestamp: new Date().toISOString(),
  archivos: archivos,
  status: "deployed",
};

fs.writeFileSync(
  path.join(stagingDir, "deploy-log.json"),
  JSON.stringify(deployLog, null, 2)
);

console.log(`  ✓ Desplegado en: ${deployLog.url}`);
console.log(`  ✓ Archivos: ${archivos.join(", ")}`);
console.log("=== DEPLOY COMPLETADO ===");
