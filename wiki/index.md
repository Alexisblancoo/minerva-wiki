# Índice de la Wiki — Minerva

Catálogo de todas las páginas en `wiki/`, una línea por página.

## Núcleo
- [[vision]] — Síntesis de por qué existe Minerva, propuesta de valor, fases y estado actual (Fase 0).
- [[supuestos]] — Registro de 11 supuestos (S-01 a S-11) pendientes de validación; S-10 y S-11 vienen de la competencia.
- [[roadmap]] — Fases 0–2, criterios de salida, límite de 3 semanas y bloqueos pendientes.
- [[log]] — Bitácora cronológica de todas las operaciones realizadas sobre la wiki.

## Producto (`wiki/producto/`)
- [[plan-construccion]] — Plan de 4 hitos para `minerva-app` con entregables, verificación y dependencias `S-xx`.
- [[agentes]] — Registro de agentes ejecutores: tareas asignadas, aprobadas, devueltas y para qué sirve cada uno.
- [[T01-scaffold]] — Orden entregada al ejecutor de la T01 (scaffold de `minerva-app`).

## Validación (`wiki/validacion/`)
- [[guion-visita]] — Guion de entrevista en frío para Fase 0 (incluye puerta, adelantos y paquetes por clases).
- [[plantilla-entrevista]] — Plantilla de notas crudas para copiar en `raw/entrevistas/`.
- [[tablero-seguir-parar]] — Marcador de Fase 0 (0/10 visitas, 0/3 pilotos y gatillo de paquetes por clases).

## Arquitectura (`wiki/arquitectura/`)
- [[vision-general]] — Topología del monolito Next.js + Supabase + Meta Cloud API y dependencias de `S-xx`.
- [[modelo-datos]] — Esquema relacional MVP en borrador (`tenants`, `tenant_users`, `planes`, `socios`, `pagos`, `notificaciones_whatsapp`).
- [[multi-tenant-rls]] — Aislamiento por `tenant_id`, matriz de permisos `dueno`/`recepcion` y políticas RLS en borrador.
- [[rutas-servidor]] — Contratos de endpoints autenticados, validación Zod y rutas de sistema (`/api/cron/*`, `/api/webhooks/*`).
- [[whatsapp]] — Flujo de envío por Cloud API oficial desde número central, plantilla y tope mensual.
- [[tareas-programadas]] — Barrido diario de vencimientos en `America/La_Paz` con idempotencia estricta.
- [[seguridad]] — Controles de Auth, RLS, firmas HMAC, secretos de servidor y privacidad mínima.

## Decisiones (`wiki/decisiones/`)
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

## Negocio (`wiki/negocio/`)
- [[competidor-agencia-sistemas-a-medida]] — Agencia boliviana de sistemas personalizados vista en 4 videos; datos limitados.

## Fuentes (`wiki/fuentes/`)
- [[2026-11-13-plan-fundacional]] — Resumen del plan fundacional original (`raw/fundacion/2026-11-13-plan-fundacional.md`).
- [[2026-11-13-videos-agencia]] — Resumen de 4 guiones de video de una agencia de sistemas a medida (`raw/competencia/`).

