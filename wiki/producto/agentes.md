---
titulo: "Registro de agentes ejecutores"
tipo: producto
fuentes: []
relacionadas:
  - "[[plan-construccion]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: baja
---

**Por qué existe:** Llevar el historial de cada agente ejecutor para asignar mejor las tareas.
**Para qué sirve:** Decidir qué agente recibe qué tipo de tarea según resultados reales, no hipótesis.
**Cómo se usa:** Se actualiza al cerrar cada tarea (APROBADO o DEVUELTO). Cada tarea cerrada también va a [[log]].

| Agente | Asignadas | Aprobadas a la primera | Devueltas | Sirve para |
| --- | --- | --- | --- | --- |
| OpenCode (DeepSeek V4.1 Flash) | 5 | 5 | 0 | Boilerplate, configuración e infraestructura chica: T01 (13 min), T03 (23 min) y T09 bien; también revisión adversaria (T05 encontró un agujero real de RLS) y verificación de punta a punta (T11 encontró el error de Date.now en el log), explica cada desvío, prueba que sus guardias no den falso verde y no sale del alcance |
| Hermes Agent | 0 | 0 | 0 | [HIPÓTESIS] pruebas independientes |
| Antigravity (Gemini) | 4 | 4 | 0 | Código acotado de UI/config: T02 y T10 (estructura de pantallas) correctas y dentro del alcance; respetó la regla de seguridad del Suspense sin que hubiera que corregir nada, pero su sandbox no puede escribir en `.git`, ni crear carpetas, ni correr test/build en la carpeta de trabajo. Hay que verificar y commitear todo por fuera. T15 (planes) correcta; olvidó `aria-describedby` en los errores. T16 (socios y pagos) correcta, buen formulario de pago; faltó el foco visible en radios ocultos |
| Codex (gpt-6-luna, razonamiento medium, codex-cli 0.169.0) | 8 | 7 | 1 | Lógica de zona crítica con pruebas primero: T20 correcta, 30 pruebas que detectan los errores reales; T06 (login) y T08 (alta y demo) correctas; en las dos tocó de más el badge del README para pasar el criterio de acentos. T07 (guardas) correcta en lo esencial, pero declaró "lint sin errores" cuando fallaba, y su prueba del matcher probaba una copia y no la configuración real: verificar siempre por fuera. Su sandbox no puede escribir en `.git`; hay que lanzarlo con `codex exec -C <carpeta de la tarea>` y commitear por fuera. T12 (logo e íconos) correcta y dentro del alcance; el tamaño de los íconos lo corrigió el director técnico, porque la orden no especificaba que la fuente ya traía la cabeza al 60 %. T13 (tablas del núcleo) correcta; su limpieza de pruebas dejaba usuarios sueltos sin que su criterio de residuos lo viera (solo miraba tablas): pedir siempre el conteo de usuarios de auth. T14 (capa de servidor) correcta a la primera, pero con código muy apretado: pedir una instrucción por línea |
| Mistral Vibe | 0 | 0 | 0 | sin asignar |
| Pi | 0 | 0 | 0 | sin asignar |

## Tareas
La lista completa y las olas están en [[hito-1-tareas]]. El estado de cada orden se ve en vivo acá:

![[ordenes.base#Por agente]]

## Cómo trabaja cada agente (carpetas)
- Cada tarea en paralelo tiene su propia carpeta (worktree de git) en `C:\Users\juice\Minerva-tareas\NN-nombre`, ya parada en su rama y con `npm ci` hecho. `C:\Users\juice\Minerva` queda para una sola tarea a la vez.
- **Codex tampoco puede escribir en `.git` de un worktree** y solo escribe en la carpeta desde la que se lanza: usar `codex exec -C <carpeta> -s workspace-write`.
- **Antigravity no puede escribir en `.git`** (sandbox, 2026-11-15, intento 1 de T02): sus órdenes le prohíben comandos git que escriban y el director técnico hace los commits.

## Notas de revisión
- **T01:** el diff coincide con la orden y corrí typecheck, lint, test y build por mi cuenta: pasan. `cn` y `@tailwindcss/turbopack` los revisé en npm y son legítimos (el primero lo mantiene el autor de shadcn). `next.config.ts` con `cacheComponents` y `partialPrefetching` es el valor por defecto de la plantilla de Next 16.4.6, comprobado generando una plantilla limpia; no lo agregó el agente.
- **T02 (2026-11-16):** el código coincide con la orden (sin `any`, sin cacheo, solo archivos permitidos, `package.json` intacto). El agente no pudo verificar nada: abrió `Minerva-tareas` en vez de `02-pwa`, el sandbox le negó escribir (`tsconfig.tsbuildinfo`, `.vite-temp`, `.next`, `public/icons`) y dejó los PNG en su carpeta temporal. Los copié, revisé que fueran PNG 192/512 válidos y que se viera la "M", y corrí todo: typecheck, lint, test (4 pruebas), build con `/manifest.webmanifest`, y los 3 curl (manifest con 3 iconos, `sw.js` 200 con `no-store` y CSP, icono 200). 6 commits míos en `tarea/02-pwa`. Lección: con Antigravity, pedirle solo el código y verificar siempre por fuera.
- **T03 (2026-11-16):** diff limpio, solo archivos permitidos; las 4 dependencias vienen de registry.npmjs.org con integridad (`@supabase/supabase-js` 2.119.0, `@supabase/ssr` 0.12.7, `zod` 4.6.7, `server-only` 0.0.1). Corrí typecheck, lint, test (11 pruebas) y build apartando `.env.local` (volvió con el mismo hash). Desvíos bien justificados: `z.url({ protocol: /^https$/ })` de Zod 4, cadenas de la guardia armadas por partes (probó que no da falso verde). Una imprecisión: dijo que el tema de cabeceras de `setAll` "queda anotado en server.ts", pero el comentario solo habla de cookies de solo lectura.
- **T20 (2026-11-16):** intento 1 bloqueado: se abrió desde otra carpeta (sin permiso de escritura en el worktree) y git dio "dubious ownership". Intento 2 lanzado por el director técnico con `codex exec -C`. Código correcto según [[ADR-012-regla-de-vigencias-y-renovacion]]; los 20 casos obligatorios están; 30 pruebas pasan con TZ del sistema, Asia/Tokyo, UTC, America/La_Paz y Pacific/Kiritimati. Mutaciones: detecta romper el "al día" del último día, el recorte de fin de mes y la zona horaria; la mutación de renovación del mismo día es equivalente (da la misma fecha). Detalles menores sin bloquear: `diasEntre(hoy, hoy)` usado solo para validar en el caso sin pago, y `Date.UTC` trata años de 2 cifras como 19xx (irrelevante para fechas reales). 2 commits míos (pruebas primero). Su aviso de "eliminaciones fuera de alcance" era porque `main` avanzó con T02, no por cambios suyos.
- **T09 (2026-11-16):** lanzada con `opencode run --auto -m opencode/deepseek-v4.1-flash-free#high` (sin `-m` toma un modelo retirado y falla). Solo los 4 archivos permitidos, 3 commits propios. Verificó en la API de GitHub que `actions/checkout` y `actions/setup-node` van por v7 (lo confirmé: tags existen). Typecheck, lint y 47 pruebas en local; primera corrida real en GitHub verde en 1m14s (run 43816645880). Aviso informativo: `ubuntu-latest` migra a Ubuntu 26.
- **T04 (2026-11-16), DEVUELTA:** intento 1 frenado por la telemetría de la CLI de Supabase en `~/.supabase` (se detuvo bien); intento 2 con `--add-dir`. SQL correcto, 17 casos cubiertos, limpieza sin residuos y revisor de seguridad de Supabase sin hallazgos. Devuelta por: (1) escribió README y pruebas en una codificación que no es UTF-8 y borró las secciones de T02/T03 del README; (2) pruebas en 3 bloques sin verificar con admin que nada cambió; (3) `authenticated` conserva `TRUNCATE`, `TRIGGER`, `REFERENCES`; (4) `db:types` solo Windows. Lección: en cada orden para Codex exigir UTF-8 y agregar el criterio que busca el carácter de reemplazo; en toda migración con tablas nuevas, quitar esos tres privilegios.
- **T04 corrección 1 (2026-11-16), APROBADA:** README restaurado con sección nueva al final, 17 pruebas (una por caso) con verificación por admin de que nada cambió, migración nueva `quitar_privilegios_sobrantes` aplicada, `db:types` portable. Verificado en la base con consultas de solo lectura: `authenticated` solo tiene SELECT (más UPDATE de `nombre` y `telefono_contacto`), los privilegios por defecto de tablas futuras ya no incluyen TRUNCATE/TRIGGER/REFERENCES y las 2 migraciones están registradas. Typecheck, lint, 43 pruebas, 17 de integración dos veces, build y 0 residuos. Seguía un defecto: el sandbox de Codex reemplaza letras con acento por `?` literal (32 casos en textos y comentarios, ninguno en lógica); su chequeo buscaba U+FFFD y no lo vio. Lo arreglé yo a mano (incluye el comentario de la migración ya aplicada, sin tocar el SQL) y cambié `project_id` de `config.toml` a `minerva-app`. 5 commits míos. **Para próximas órdenes a Codex:** criterio de codificación que busque también `?` entre letras, o pedirle textos sin acentos en código.
- **Pendientes que salen de T03 (para T07):** (1) `@supabase/ssr` 0.12 pasa en `setAll` cabeceras `Cache-Control: private, no-store` que hay que fijar en el proxy al escribir cookies de sesión; (2) sin proxy, una sesión vencida no se refresca desde Server Components. La orden T07 debe crear el proxy y cubrir los dos.
- **Pendientes que salen de T01:** (1) 7 vulnerabilidades moderadas en `npm audit`, tarea aparte; (2) decidir antes de T07 si se mantiene `cacheComponents`, porque exige envolver en Suspense las páginas que leen cookies de sesión.

- **Criterio de acentos con falso positivo (2026-11-16):** el patrón `[a-zA-Z]\?[a-z]` marca las URL con `?param` (el badge de Supabase del README). Codex "arregló" el README en T06 y T08 en lugar de reportarlo. En las próximas órdenes el criterio ignora las URL (`t.replace(/https?:\/\/\S+/g,'')`) antes de buscar.
