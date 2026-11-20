# Índice de la Wiki — Minerva

Catálogo de todas las páginas en `wiki/`, una línea por página.

## Núcleo
- [[vision]] — Síntesis de por qué existe Minerva, propuesta de valor, fases y estado actual (Fase 0).
- [[supuestos]] — Registro de 15 supuestos (S-01 a S-15); S-12 es la regla de renovación y S-13 a S-15 son del vertical de clínicas.
- [[roadmap]] — Fases 0–2, criterios de salida, fecha límite del Hito 3 (2026-12-04) y bloqueos pendientes.
- [[log]] — Bitácora cronológica de todas las operaciones realizadas sobre la wiki.

## Producto (`wiki/producto/`)
- [[plan-construccion]] — Plan de 4 hitos para `minerva-app` con entregables, verificación y dependencias `S-xx`.
- [[hito-1-tareas]] — Las 11 tareas del Hito 1, qué agente recibe cada una, olas de trabajo en paralelo y bloqueos.
- [[hito-2-tareas]] — Las 4 tareas del Hito 2 (socios, planes y pagos), en serie: T13 y T14 con Codex, T15 y T16 con Antigravity.
- [[hito-3-tareas]] — Las 3 tareas del Hito 3 (puerta y panel del dueño), en serie: T17 con Codex, T18 y T19 con Antigravity.
- [[agentes]] — Registro de agentes ejecutores: tareas asignadas, aprobadas, devueltas y para qué sirve cada uno.

### Órdenes (`wiki/producto/ordenes/`)
Tablero en vivo: `ordenes.base`.
- [[T01-scaffold]] — Scaffold de `minerva-app` (OpenCode). Aprobada.
- [[T02-pwa]] — PWA instalable sin cacheo de datos (Antigravity). Aprobada e integrada en `main`.
- [[T03-entorno-supabase]] — Entorno validado con Zod y clientes de Supabase (OpenCode). Aprobada e integrada en `main`.
- [[T04-migracion-base-rls]] — Migración `tenants` + `tenant_users`, RLS y pruebas de aislamiento (Codex). Aprobada tras una corrección e integrada en `main`.
- [[T05-revision-rls]] — Revisión adversaria de la RLS: un agente distinto intenta romper el aislamiento (OpenCode). Aprobada: encontró un agujero, corregido con migración.
- [[T06-login]] — Login con correo y contraseña, compatible con cacheComponents (Codex). Aprobada.
- [[T08-alta-admin]] — Script de alta de gimnasios con todo o nada, y gimnasio de demostración (Codex). Aprobada.
- [[T07-guardas-rol]] — Proxy de sesión, guardas por rol y rutas de la app; fija el contrato `RUTAS`/`requerirRol` (Codex). Aprobada.
- [[T10-estructura-ui]] — Encabezado, navegación por rol y pantallas vacías, mobile-first (Antigravity). Aprobada.
- [[T11-verificacion-hito-1]] — Verificación de punta a punta del Hito 1 y `npm audit` (OpenCode). Aprobada: Hito 1 terminado.
- [[T12-logo-e-iconos]] — Logo de Minerva en íconos de la PWA, pestaña, encabezado y login (Codex). Aprobada.
- [[T13-tablas-nucleo]] — Tablas planes, socios y pagos con RLS y función registrar_pago (Codex, zona crítica).
- [[T14-servidor-nucleo]] — Zod, funciones de datos, acciones de servidor y demo con socios (Codex, zona crítica).
- [[T15-pantalla-planes]] — Pantalla de planes del dueño (Antigravity).
- [[T16-pantallas-socios-pagos]] — Socios, registrar pago y lista de pagos (Antigravity).
- [[T17-datos-puerta-y-panel]] — Búsqueda sin acentos, búsqueda de la puerta y datos del panel (Codex, zona crítica).
- [[T18-pantalla-puerta]] — Pantalla de la puerta /hoy (Antigravity).
- [[T19-panel-dueno]] — Panel del dueño /panel (Antigravity).
- [[T21-exportar-pagos]] — Exportar los pagos del mes a Excel desde el panel (Codex). Semilla del asistente contable.
- [[T09-ci]] — Integración continua en GitHub Actions: typecheck, lint, test y build sin secretos (OpenCode). Aprobada e integrada en `main`.
- [[T20-calculo-vigencias]] — Lógica pura de vigencias y estado del socio, adelantada del Hito 2 (Codex). Aprobada e integrada en `main`.

## Validación (`wiki/validacion/`)
Tablero en vivo: `visitas.base`.
- [[guion-visita]] — Guion de entrevista en frío para Fase 0 en gimnasios (incluye puerta, adelantos y paquetes por clases).
- [[guion-visita-clinicas]] — Guion de 7 preguntas para explorar el vertical de clínicas sin vender ni ofrecer piloto.
- [[plantilla-entrevista]] — Plantilla de notas crudas para copiar en `raw/entrevistas/`.
- [[tablero-seguir-parar]] — Metas y reglas de decisión de Fase 0; el marcador lo calcula `visitas.base`.

## Arquitectura (`wiki/arquitectura/`)
- [[vision-general]] — Topología del monolito Next.js + Supabase + Meta Cloud API y dependencias de `S-xx`.
- [[modelo-datos]] — Esquema relacional MVP en borrador (`tenants`, `tenant_users`, `planes`, `socios`, `pagos`, `notificaciones_whatsapp`).
- [[multi-tenant-rls]] — Aislamiento por `tenant_id`, matriz de permisos `dueno`/`recepcion` y políticas RLS en borrador.
- [[rutas-servidor]] — Contratos de endpoints autenticados, validación Zod y rutas de sistema (`/api/cron/*`, `/api/webhooks/*`).
- [[whatsapp]] — Flujo de envío por Cloud API oficial desde número central, plantilla y tope mensual.
- [[tareas-programadas]] — Barrido diario de vencimientos en `America/La_Paz` con idempotencia estricta.
- [[seguridad]] — Controles de Auth, RLS, firmas HMAC, secretos de servidor y privacidad mínima.

## Decisiones (`wiki/decisiones/`)
Tablero en vivo: `decisiones.base`.
- [[ADR-001-whatsapp-numero-central-y-tope]] — Número central de Minerva en MVP y tope mensual de avisos absorbido en el abono.
- [[ADR-002-alcance-mvp-planes-roles-y-pagos]] — Solo planes por fecha, roles `dueno`/`recepcion` y pagos completos guardando `monto`.
- [[ADR-003-monolito-nextjs-typescript]] — Monolito TypeScript estricto + Next.js App Router + Tailwind/shadcn como PWA.
- [[ADR-004-datos-supabase-rls-y-zod]] — Supabase (PostgreSQL + Auth + RLS con `tenant_id`), tipos generados, migraciones SQL y Zod.
- [[ADR-005-whatsapp-cloud-api-oficial]] — Uso exclusivo de WhatsApp Cloud API oficial de Meta (prohibidas APIs no oficiales).
- [[ADR-006-tareas-programadas-cron]] — Proceso diario en ruta Next.js `/api/cron/vencimientos` protegida por secreto e idempotente.
- [[ADR-007-zona-horaria-utc-la-paz]] — Almacenamiento en UTC y cálculos de vencimiento/cortes en `America/La_Paz`.
- [[ADR-008-cobro-qr-conciliacion-manual]] — Cobro a gimnasios en Bs por QR con conciliación manual en Fase 1.
- [[ADR-009-hosting-y-regla-comercial]] — Desarrollo en Vercel gratis; ADR de hosting comercial obligatorio antes del primer piloto pagado.
- [[ADR-010-demo-desechable-fase-0]] — *(Reemplazado por ADR-011)* Demo desechable de 3 pantallas en Fase 0.
- [[ADR-011-construccion-mvp-antes-visitas]] — Construcción del MVP en `minerva-app` hasta Hito 3 (límite 3 semanas) antes de visitas.
- [[ADR-012-regla-de-vigencias-y-renovacion]] — Planes en días o meses calendario, vencimiento inclusivo y desde cuándo corre una renovación.
- [[ADR-013-precio-del-piloto]] — Piloto a 250 Bs/mes hasta 200 socios (350 hasta 500), seña del primer mes por QR y precio de fundador 12 meses.
- [[ADR-014-identidad-visual-afiche-de-velada]] — Identidad visual «afiche de velada»: hueso, tinta y un bermellón; Archivo variable; marca madre con acento por rubro. `DESIGN.md` manda en toda pantalla nueva.
- [[ADR-015-pagos-por-funcion-de-base]] — Los pagos se registran solo con la función de base registrar_pago, que calcula las fechas en SQL y actualiza al socio en la misma transacción.

## Negocio (`wiki/negocio/`)
- [[precios-y-costos]] — Cuenta de costos fijos y de WhatsApp, punto de equilibrio en dos escenarios de tipo de cambio y cifras por confirmar.
- [[competidor-agencia-sistemas-a-medida]] — Agencia boliviana de sistemas personalizados vista en 4 videos; datos limitados.
- [[vertical-clinicas]] — Hipótesis de un segundo vertical (agenda y recordatorio de turnos); en espera, sin código, con condición de apertura.

## Ideas en espera (`wiki/ideas/`)
- [[asistente-contable-ia]] — IA que asiste en la contabilidad de un SaaS boliviano; en espera hasta tener 3 pilotos. Incluye 4 prompts contables adaptados a Minerva.
- [[tienda-del-gimnasio]] — Idea en evaluación: vender suplementos y bebidas desde recepción. Se valida en las visitas antes de construir.
- [[catalogo-para-tiendas]] — Idea en evaluación: catálogo online con carrito, cupones, pedidos por WhatsApp y panel para tiendas de ropa. Primero una demo.

## Fuentes (`wiki/fuentes/`)
- [[2026-11-13-plan-fundacional]] — Resumen del plan fundacional original (`raw/fundacion/2026-11-13-plan-fundacional.md`).
- [[2026-11-13-videos-agencia]] — Resumen de 4 guiones de video de una agencia de sistemas a medida (`raw/competencia/`).
- [[2026-11-15-plantilla-clinicas-gemini]] — Plantilla de agendamiento médico generada por IA: qué se tomó y qué se descartó.
