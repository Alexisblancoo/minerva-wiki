# Bitácora — Minerva

Registro cronológico de operaciones sobre la wiki (solo se agrega al final).

## [2026-11-13] ingesta | Plan fundacional de Minerva
- Creada la estructura inicial de 3 capas (`CLAUDE.md`, `raw/`, `wiki/`).
- Guardada la fuente original en `raw/fundacion/2026-11-13-plan-fundacional.md`.
- Creados [[2026-11-13-plan-fundacional]], [[vision]], [[supuestos]] e [[index]].
- Pendiente visto bueno del fundador y respuestas a las 5 preguntas de diseño antes de armar `validacion/`, `arquitectura/`, `decisiones/`, `producto/`, `negocio/` y `roadmap.md`.

## [2026-11-13] decidir | Definiciones operativas del MVP (WhatsApp, alcance, roles, zona horaria, QR y hosting)
- Creados [[ADR-001-whatsapp-numero-central-y-tope]] y [[ADR-002-alcance-mvp-planes-roles-y-pagos]].
- Actualizados [[vision]] y [[supuestos]] (`S-04`, `S-07`, `S-08`, `S-09`) con las decisiones tomadas y sin tocar `raw/`.

## [2026-11-13] validacion | Kit de validación en calle para Fase 0
- Creados [[guion-visita]], [[plantilla-entrevista]] y [[tablero-seguir-parar]] en `wiki/validacion/`.
- Actualizado [[index]] con las nuevas páginas de `decisiones/` y `validacion/`.

## [2026-11-13] arquitectura | ADRs del stack y documentación de arquitectura MVP (paso 5)
- Partido [[ADR-002-alcance-mvp-planes-roles-y-pagos]] dejando solo alcance (planes, roles y pagos).
- Creados [[ADR-003-monolito-nextjs-typescript]], [[ADR-004-datos-supabase-rls-y-zod]], [[ADR-005-whatsapp-cloud-api-oficial]], [[ADR-006-tareas-programadas-cron]], [[ADR-007-zona-horaria-utc-la-paz]], [[ADR-008-cobro-qr-conciliacion-manual]] y [[ADR-009-hosting-y-regla-comercial]].
- Creadas las 7 páginas de `wiki/arquitectura/` ([[vision-general]], [[modelo-datos]], [[multi-tenant-rls]], [[rutas-servidor]], [[whatsapp]], [[tareas-programadas]], [[seguridad]]), marcando dependencias explícitas de supuestos `S-xx`.
- Actualizado [[index]] y detenida la ejecución en paso 5 a la espera de las primeras entrevistas para paso 6.

## [2026-11-13] decidir | Demo desechable permitida en Fase 0 (ADR-010)
- Creado [[ADR-010-demo-desechable-fase-0]] (3 pantallas, máximo 3 días, sin login/DB/WhatsApp real, sin reutilizar código).
- Ajustada la regla de Fase 0 en `CLAUDE.md` y actualizados [[vision]], [[guion-visita]] (mostrar solo después de las preguntas) e [[index]].

## [2026-11-13] validacion | Ajuste de guion de visita y regla de cierre en tablero
- Actualizado [[guion-visita]] con nueva apertura de usted, dolor principal primero, cuantificación de vencidos/plata perdida, sistemas previos, precio fijo `[PRECIO] Bs/mes`, cierre con seña QR reembolsable o WhatsApp escrito, y notas prácticas de horario/recepción.
- Actualizado [[tablero-seguir-parar]] aclarando que solo cuenta como piloto cerrado una seña pagada o confirmación escrita (no un "sí" verbal).

## [2026-11-13] decidir | Construcción del MVP antes de completar visitas de Fase 0 (ADR-011)
- Creado [[ADR-011-construccion-mvp-antes-visitas]] aceptando explícitamente el riesgo de programar sobre supuestos `S-01` a `S-09` sin validar, con límite de 3 semanas hasta el Hito 3.
- Marcado [[ADR-010-demo-desechable-fase-0]] como reemplazado por `ADR-011`.
- Ajustada la regla de Fase 0 en `CLAUDE.md` y actualizados [[vision]], [[guion-visita]] (sistema real en lugar de demo) e [[index]].
- Creados [[roadmap]] y [[plan-construccion]] con los 4 hitos, criterios de verificación y dependencias `S-xx`.


## [2026-11-13] producto | Orquestación del Hito 1 en 11 tareas
- Repo `minerva-app` irá en `C:\Users\juice\minerva` (fuera de OneDrive). Supabase en proyecto cloud de desarrollo (sin Docker por ahora); migraciones en `supabase/migrations`.
- Creado [[agentes]] con el registro de agentes. Hito 1 dividido en T01-T11, en serie; T04-T09 son zona crítica.

## [2026-11-13] ingesta | Videos de agencia de sistemas a medida
- Fuente guardada por el director técnico en `raw/competencia/2026-11-13-videos-agencia-sistemas-a-medida.md` a pedido explícito del fundador (excepción a "raw/ solo lo escribe el fundador").
- Creados [[2026-11-13-videos-agencia]] y [[competidor-agencia-sistemas-a-medida]]. Agregados `S-10` y `S-11` a [[supuestos]], ambos ABIERTO; `S-01` a `S-09` sin cambios.
- Corrección: lo señalado antes como contradicción con [[ADR-008-cobro-qr-conciliacion-manual]] es una brecha: ese ADR trata el cobro de Minerva a gimnasios, no la verificación de pagos de socios.
- Guardada la orden [[T01-scaffold]] en `wiki/producto/ordenes/`. Actualizado [[index]].

## [2026-11-13] producto | T01 aprobada e integrada; S-11 con observación del fundador
- T01 (scaffold de `minerva-app`, OpenCode) APROBADA a la primera: revisada contra la orden y los ADR-003/004; typecheck, lint, test y build verificados por el director técnico; integrada en `main` de `C:\Users\juice\Minerva`. Registro en [[agentes]].
- Actualizado `S-11` en [[supuestos]] con la observación del fundador sobre billares y gimnasios en Santa Cruz (señal de mercado, no de disposición a pagar).
- Pendientes: `npm audit` en tarea aparte y decisión sobre `cacheComponents` antes de T07.

## [2026-11-13] producto | Repos subidos a GitHub y orden T02
- Subidos como privados: `minerva-wiki` (rama `master`) y `minerva-app` (`main` y `tarea/01-scaffold`), cuenta del fundador. El fundador continuará en otra PC clonando desde GitHub.
- Creada la orden [[T02-pwa]] (Antigravity): PWA sin cacheo de datos por seguridad en dispositivos compartidos de recepción.
