#!/usr/bin/env node
// Lint de la wiki de Minerva. Sin dependencias.
//   node tools/lint-wiki.mjs            revisa wiki/
//   node tools/lint-wiki.mjs --staged   además rechaza cambios a archivos existentes de raw/
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, basename, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const wikiDir = join(root, "wiki");

const TIPOS = [
  "vision", "supuesto", "validacion", "negocio-visitado", "competidor", "vertical",
  "producto", "orden", "arquitectura", "decision", "fuente", "idea",
];
const CONFIANZA = ["alta", "media", "baja"];
const BASE = ["titulo", "tipo", "fuentes", "relacionadas", "creado", "actualizado", "confianza"];
const POR_TIPO = {
  decision: ["estado"],
  idea: ["estado"],
  orden: ["tarea", "hito", "agente", "estado"],
  "negocio-visitado": ["negocio", "vertical", "fecha_visita", "estado"],
};
const VALORES = {
  decision: { estado: ["propuesta", "aceptada", "reemplazada"] },
  idea: { estado: ["en-espera", "en-evaluacion", "activa", "descartada"] },
  orden: { estado: ["borrador", "lista", "en-curso", "entregada", "aprobada", "devuelta"] },
  "negocio-visitado": {
    estado: ["visitado", "interesado", "piloto-cerrado", "descartado"],
    vertical: ["gimnasio", "clinica", "billar", "otro"],
  },
};
const SIN_FRONTMATTER = ["index.md", "log.md"];

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const files = walk(wikiDir);
const pages = files.filter((f) => f.endsWith(".md"));
const names = new Set(files.map((f) => basename(f).replace(/\.md$/, "")));
const errors = [];
const err = (file, msg) => errors.push(`${relative(root, file).replaceAll("\\", "/")}: ${msg}`);

const frontmatter = (text) => {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].replace(/\s+#.*$/, "").replace(/^["']|["']$/g, "").trim();
  }
  return out;
};

// Quita bloques de código (cercas de 3+ backticks) y código en línea.
const sinCodigo = (text) => {
  const out = [];
  let fence = null;
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      if (m && m[1][0] === fence[0] && m[1].length >= fence.length) fence = null;
      continue;
    }
    if (m) { fence = m[1]; continue; }
    out.push(line.replace(/`[^`]*`/g, ""));
  }
  return out.join("\n");
};

const index = readFileSync(join(wikiDir, "index.md"), "utf8");

for (const file of pages) {
  const text = readFileSync(file, "utf8");
  const name = basename(file, ".md");

  if (!/^[A-Za-z0-9-]+$/.test(name)) err(file, "nombre de archivo fuera de kebab-case (sin tildes ni espacios)");

  if (!SIN_FRONTMATTER.includes(basename(file))) {
    const fm = frontmatter(text);
    if (!fm) {
      err(file, "falta frontmatter YAML");
    } else {
      for (const k of BASE) if (!(k in fm)) err(file, `falta la propiedad '${k}'`);
      if (fm.tipo && !TIPOS.includes(fm.tipo)) err(file, `tipo inválido '${fm.tipo}'`);
      if (fm.confianza && !CONFIANZA.includes(fm.confianza)) err(file, `confianza inválida '${fm.confianza}'`);
      for (const k of POR_TIPO[fm.tipo] ?? []) if (!fm[k]) err(file, `tipo '${fm.tipo}' exige la propiedad '${k}'`);
      for (const [k, ok] of Object.entries(VALORES[fm.tipo] ?? {})) {
        if (fm[k] && !ok.includes(fm[k])) err(file, `${k} inválido '${fm[k]}' (válidos: ${ok.join(", ")})`);
      }
    }
    if (!index.includes(`[[${name}]]`) && !index.includes(`[[${name}|`)) err(file, "no figura en wiki/index.md");
  }

  for (const m of sinCodigo(text).matchAll(/\[\[([^\]]+)\]\]/g)) {
    const target = m[1].split("|")[0].split("#")[0].trim().split("/").pop();
    if (target && !names.has(target) && !names.has(target.replace(/\.md$/, ""))) {
      err(file, `wikilink roto [[${m[1]}]]`);
    }
  }
}

if (process.argv.includes("--staged")) {
  const out = execSync("git diff --cached --name-status", { cwd: root, encoding: "utf8" });
  for (const line of out.split("\n").filter(Boolean)) {
    const [status, ...paths] = line.split("\t");
    if (!status.startsWith("A") && paths.some((p) => p.startsWith("raw/"))) {
      errors.push(`${paths.join(" -> ")}: raw/ es intocable (solo se agregan archivos nuevos; estado git '${status}')`);
    }
  }
}

if (errors.length) {
  console.error(`lint-wiki: ${errors.length} problema(s)\n` + errors.map((e) => "  - " + e).join("\n"));
  process.exit(1);
}
console.log(`lint-wiki: OK (${pages.length} páginas)`);
