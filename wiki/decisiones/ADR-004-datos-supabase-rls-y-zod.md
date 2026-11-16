---
titulo: "ADR-004: Supabase (PostgreSQL + Auth + RLS) y validación con Zod"
tipo: decision
estado: aceptada
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[modelo-datos]]"
  - "[[multi-tenant-rls]]"
  - "[[seguridad]]"
  - "[[ADR-003-monolito-nextjs-typescript]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

**Por qué existe:** Define la capa de persistencia, autenticación, aislamiento multi-tenant y validación de entradas.
**Para qué sirve:** Garantizar que ningún gimnasio vea datos de otro y que toda entrada al servidor esté validada antes de tocar la base.
**Cómo se usa:** Referencia obligatoria al escribir migraciones SQL, políticas RLS y esquemas Zod en [[modelo-datos]], [[multi-tenant-rls]] y [[seguridad]].

## Contexto
Minerva es un SaaS B2B multi-tenant donde cada gimnasio es un inquilino (`tenant`). Se requiere base relacional, autenticación lista para usar y bajo costo fijo inicial (`raw/fundacion/2026-11-13-plan-fundacional.md`).

## Opciones consideradas
1. **PostgreSQL autohospedado + Auth propio:** Demasiada carga operativa para un desarrollador solo.
2. **Supabase (PostgreSQL + Auth) + cliente tipado + migraciones SQL + Zod (elegida):** Auth integrado, RLS nativo en PostgreSQL y plan gratuito para desarrollo/piloto inicial (pasando a plan pago con backups desde el primer cliente que paga, según `raw/fundacion/2026-11-13-plan-fundacional.md`).

## Decisión
- **Base de datos y Auth:** Supabase (PostgreSQL + Auth).
- **Aislamiento:** Multi-tenant con `tenant_id` en cada tabla de negocio y Row Level Security (RLS) activo en todas ellas.
- **Acceso a datos:** Cliente oficial de Supabase con tipos generados desde la base y migraciones SQL versionadas.
- **Validación:** Zod en formularios y en cada entrada de servidor (Route Handlers / Server Actions).

## Consecuencias
- **Positivas:** Aislamiento de datos aplicado por el motor de base de datos, Auth resuelto sin código extra y migraciones reproducibles.
- **Negativas / Riesgos:** Las operaciones administrativas (ej. cron global o webhook de WhatsApp sin sesión de usuario) requieren cliente de servicio (`service_role`) cuidadosamente aislado en el servidor.

