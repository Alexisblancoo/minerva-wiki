---
titulo: "Arquitectura: Seguridad"
tipo: arquitectura
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[multi-tenant-rls]]"
  - "[[rutas-servidor]]"
  - "[[whatsapp]]"
  - "[[ADR-004-datos-supabase-rls-y-zod]]"
  - "[[ADR-005-whatsapp-cloud-api-oficial]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: media
---

**Por qué existe:** Consolida los controles mínimos de seguridad para proteger datos personales de socios, ingresos del negocio y secretos de infraestructura.
**Para qué sirve:** Checklist de seguridad obligatoria antes de exponer Minerva a clientes reales en Fase 1.
**Cómo se usa:** Revisar cada punto al implementar autenticación, rutas de servidor, variables de entorno y webhooks.

## Capas de seguridad (MVP)

1. **Autenticación y sesiones:**
   - Gestionadas por **Supabase Auth** ([[ADR-004-datos-supabase-rls-y-zod]]).
   - Validación de sesión en el servidor en cada Route Handler / Server Action protegido (no confiar solo en middleware o cliente).
2. **Aislamiento y autorización:**
   - **RLS obligatorio** en todas las tablas con `tenant_id` ([[multi-tenant-rls]]).
   - Verificación explícita de rol (`dueno` vs `recepcion`) en servidor para bloquear acceso de `recepcion` a ingresos totales del mes ([[ADR-002-alcance-mvp-planes-roles-y-pagos]]).
3. **Validación de entradas:**
   - **Zod** en formularios y en **todas** las entradas del servidor (body, query params, path params) ([[ADR-004-datos-supabase-rls-y-zod]]).
   - TypeScript estricto (`cero any`) para evitar bypasses de tipos.
4. **Protección de rutas de sistema:**
   - `/api/webhooks/whatsapp`: verificar firma HMAC SHA-256 (`X-Hub-Signature-256`) enviada por Meta usando `META_APP_SECRET` antes de procesar el payload.
   - `/api/cron/vencimientos`: exigir `CRON_SECRET` en header `Authorization` con comparación segura.
5. **Manejo de secretos:**
   - `SUPABASE_SERVICE_ROLE_KEY`, `META_WHATSAPP_TOKEN`, `META_APP_SECRET` y `CRON_SECRET` viven **solo** en variables de entorno del servidor (nunca con prefijo `NEXT_PUBLIC_` ni en esta wiki/git).
   - El cliente `service_role` se instancia únicamente en rutas de sistema (`/api/cron/*`, `/api/webhooks/*` y tareas admin), nunca en componentes cliente ni rutas operadas por usuarios finales cuando basta RLS.
6. **Privacidad mínima:**
   - Solo se almacenan datos necesarios para cobrar mensualidades (`nombre_completo`, `telefono_whatsapp`, `documento` opcional), sin datos clínicos ni bancarios de socios (`raw/fundacion/2026-11-13-plan-fundacional.md`).

## Dependencias de supuestos abiertos (`S-xx`)
- **`S-04` (Roles `dueno` y `recepcion`):** La política de autorización asume que estos 2 roles cubren la operación. Si la calle exige más roles o acceso desde múltiples dispositivos compartidos en recepción (ej. cambio rápido de turno con PIN), habrá que revisar la gestión de sesiones.
- **`S-08` (Número central de WhatsApp):** Con un número central, hay un único conjunto de credenciales de Meta en el servidor. Si en Fase 2 cada gimnasio conecta su propio WABA, habrá que cifrar/aislar tokens por tenant o usar permisos delegados de Meta.

