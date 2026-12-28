// Ejecuta los ejemplos de TypeScript (capítulos 1 a 3) y compila con
// Vite cada carpeta con index.html (capítulos 4 a 14).
import { spawnSync } from "node:child_process";
import { globSync } from "node:fs";
import { dirname } from "node:path";

// Falla a propósito: enseña qué deja pasar «any»
const DEBE_FALLAR = ["capitulo-01/21-any.ts"];
// Necesita un navegador
const SIN_EJECUTAR = ["capitulo-01/24-as-solo-navegador.ts"];

const errores = [];
function lanzar(nombre, orden, debeFallar = false) {
  const r = spawnSync("npx", orden, {
    encoding: "utf8",
    shell: process.platform === "win32",
  });
  const bien = (r.status !== 0) === debeFallar;
  console.log(bien ? "bien " : "FALLA", nombre);
  if (!bien) {
    console.log(r.stdout, r.stderr);
    errores.push(nombre);
  }
}

const ruta = (r) => r.replaceAll("\\", "/");

for (const f of globSync("capitulo-0[123]/*.ts").map(ruta).sort()) {
  if (SIN_EJECUTAR.includes(f)) continue;
  lanzar(f, ["tsx", f], DEBE_FALLAR.includes(f));
}

const indices = globSync(["capitulo-*/index.html", "capitulo-*/*/index.html"])
  .map(ruta)
  .filter((f) => !f.startsWith("capitulo-15/"));
for (const f of indices.sort()) {
  const raiz = dirname(f);
  lanzar(raiz, ["vite", "build", raiz, "--config", "vite.config.ts", "--logLevel", "warn"]);
}

if (errores.length > 0) {
  console.log(`\nFallan ${errores.length}: ${errores.join(", ")}`);
  process.exit(1);
}
