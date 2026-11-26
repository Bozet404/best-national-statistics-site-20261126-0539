/* NusaStat — program penyerahan entri (Node 22, pustaka standar saja).
   Menyalin app/ dan screenshots/ dari repositori ke direktori keluaran,
   lalu menulis dossier.json dari berkas-berkas itu. */
import { buildDossier } from "./vendor/makefun-frontend.ts";
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, resolve } from "node:path";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.cwd(), process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

/* Buat direktori keluaran hanya bila belum ada; jangan pernah menghapusnya. */
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}

for (const name of ["app", "screenshots"]) {
  const src = join(repoRoot, name);
  const dst = join(outDir, name);
  if (!existsSync(src)) {
    throw new Error("missing input directory: " + src);
  }
  cpSync(src, dst, { recursive: true });
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});

writeFileSync(join(outDir, "dossier.json"), dossier);
console.log("wrote " + join(outDir, "dossier.json") + " (" + dossier.length + " bytes)");
