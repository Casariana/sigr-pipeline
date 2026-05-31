const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const srcDir = path.join(__dirname, "..", "src");
const distDir = path.join(__dirname, "..", "dist");

const archivos = fs.readdirSync(srcDir).filter((f) => f.endsWith(".js"));

console.log("=== ETAPA BUILD: Construcción SIGR ===");

for (const archivo of archivos) {
  const ruta = path.join(srcDir, archivo);
  execSync(`node --check "${ruta}"`, { stdio: "inherit" });
  console.log(`  ✓ Sintaxis válida: ${archivo}`);
}

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

for (const archivo of archivos) {
  fs.copyFileSync(path.join(srcDir, archivo), path.join(distDir, archivo));
}

const manifest = {
  app: "SIGR",
  version: require("../package.json").version,
  buildDate: new Date().toISOString(),
  modulos: archivos.map((f) => f.replace(".js", "")),
};

fs.writeFileSync(path.join(distDir, "manifest.json"), JSON.stringify(manifest, null, 2));

console.log("  ✓ Artefactos generados en dist/");
console.log("=== BUILD COMPLETADO ===");
