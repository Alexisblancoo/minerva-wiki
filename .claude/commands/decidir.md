---
description: DECIDIR - registrar una decisión como ADR
argument-hint: <la decisión en una frase>
---
Ejecutá la operación **DECIDIR** de `CLAUDE.md` (sección 4) para: $ARGUMENTS

- Antes de escribir, decime si la decisión contradice algún ADR vigente o depende de un supuesto `ABIERTO`.
- Usá `plantillas/adr.md`, con el siguiente número libre en `wiki/decisiones/`.
- Si reemplaza a otro ADR, marcá el anterior `estado: reemplazada`.
- Actualizá las páginas afectadas, `index.md` y `log.md`. `node tools/lint-wiki.mjs`, un commit `decidir: <título>`.
