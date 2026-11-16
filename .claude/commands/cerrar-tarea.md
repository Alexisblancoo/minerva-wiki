---
description: CERRAR TAREA - revisar la entrega de un agente y registrar el resultado
argument-hint: <TNN> [ruta al repo minerva-app]
---
Ejecutá la operación **CERRAR TAREA** de `CLAUDE.md` (sección 4) para `$ARGUMENTS`.

1. Leé la orden en `wiki/producto/ordenes/`.
2. En el repo `minerva-app` (por defecto `C:\Users\juice\Minerva`), sobre la rama de la tarea:
   - `git diff main --stat` contra la lista de archivos permitidos de la orden.
   - Corré vos mismo `npm run typecheck`, `npm run lint`, `npm run test` y `npm run build`.
   - Si es zona crítica, leé el SQL y las pruebas completas.
3. Decime el veredicto con evidencia: APROBADA o DEVUELTA (con la lista exacta de qué corregir).
4. **No integres a `main` ni hagas push sin que yo lo confirme.**
5. Con mi OK: actualizá `estado` de la orden, la tabla de `wiki/producto/agentes.md` (asignadas, aprobadas a la primera, devueltas, para qué sirve) y `wiki/log.md`. Si quedó desbloqueada otra orden, pasala a `lista` o escribila.
6. `node tools/lint-wiki.mjs`, un commit `producto: <TNN> <resultado>`.
