---
description: INGERIR una fuente nueva de raw/ en la wiki
argument-hint: <ruta dentro de raw/>
---
Ejecutá la operación **INGERIR** de `CLAUDE.md` (sección 4) sobre `$ARGUMENTS`.

- Leé primero `CLAUDE.md`, `wiki/index.md` y las últimas 5 entradas de `wiki/log.md`.
- Paso 2 es obligatorio: contame hallazgos y páginas a tocar, y esperá mi OK antes de escribir.
- Si es una entrevista, creá la página del negocio desde `plantillas/negocio-visitado.md` con todas sus propiedades.
- Al terminar: `node tools/lint-wiki.mjs`, un solo commit `ingesta: <título>`.
