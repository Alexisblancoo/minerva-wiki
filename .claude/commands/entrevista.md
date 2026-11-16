---
description: Convertir una transcripción o notas sueltas de una visita en entrevista cruda e ingerirla
argument-hint: <transcripción, notas o ruta a un archivo de texto>
---
Ejecutá la operación **ENTREVISTA** de `CLAUDE.md` (sección 4) con este material:

$ARGUMENTS

- No agregues nada que yo no haya dicho. Lo que falte queda como `[no se preguntó]`.
- Conservá las citas textuales tal cual, entre comillas.
- Guardá el archivo nuevo en `raw/entrevistas/AAAA-MM-DD-nombre-negocio.md` y seguí con INGERIR (ahí sí esperá mi OK antes de tocar `wiki/`).
- Decime de frente qué supuestos `S-xx` valida o refuta esta visita.
