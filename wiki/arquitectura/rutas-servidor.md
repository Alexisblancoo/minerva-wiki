---
titulo: "Arquitectura: Rutas de servidor (contratos MVP)"
tipo: arquitectura
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision-general]]"
  - "[[modelo-datos]]"
  - "[[whatsapp]]"
  - "[[tareas-programadas]]"
  - "[[seguridad]]"
  - "[[ADR-003-monolito-nextjs-typescript]]"
  - "[[ADR-004-datos-supabase-rls-y-zod]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: media
---

**Por qué existe:** Define los puntos de entrada del servidor Next.js (App Router) y sus contratos de validación y autorización.
**Para qué sirve:** Mantener una superficie mínima de endpoints, toda validada con Zod y con reglas claras de quién puede llamar a qué.
**Cómo se usa:** Guía de contratos para implementar Route Handlers / Server Actions en Fase 1.

## Mapa de rutas del servidor

### 1. Rutas de aplicación (autenticadas por sesión Supabase)
Las lecturas simples protegidas por RLS pueden hacerse desde Server Components; las mutaciones y agregaciones sensibles pasan por contratos validados con **Zod** ([[ADR-004-datos-supabase-rls-y-zod]]):

| Ruta / Acción | Roles | Entrada (Zod) | Qué hace |
| --- | --- | --- | --- |
| `POST /api/socios` | `dueno`, `recepcion` | `nombre_completo`, `telefono_whatsapp`, `documento?` | Crea socio en el `tenant_id` del usuario. |
| `PATCH /api/socios/[id]` | `dueno`, `recepcion` | Campos editables de socio | Edita datos o da de baja (`estado: 'inactivo'`). |
| `GET /api/socios?q=...` | `dueno`, `recepcion` | Query de búsqueda | Búsqueda rápida para **control de ingreso** (devuelve estado al día / vencido según `America/La_Paz`). |
| `POST /api/pagos` | `dueno`, `recepcion` | `socio_id`, `plan_id`, `metodo` | Calcula `fecha_inicio` y `fecha_vencimiento` en `America/La_Paz`, toma `precio_bs` del plan, inserta en `pagos` y actualiza `socios.fecha_vencimiento_actual`. |
| `GET /api/panel/resumen` | **Solo `dueno`** | `mes?` (`YYYY-MM`) | Devuelve: quién debe, quién vence esta semana e **ingresos del mes**. Devuelve `403` si `rol = 'recepcion'`. |
| `POST /api/planes` / `PATCH /api/planes/[id]` | **Solo `dueno`** | `nombre`, `duracion_unidad`, `duracion_cantidad`, `precio_bs` | Administra planes del gimnasio. |

### 2. Rutas de sistema (sin sesión de usuario)

| Ruta | Autenticación | Propósito |
| --- | --- | --- |
| `GET /api/webhooks/whatsapp` | `hub.verify_token` | Verificación inicial del webhook ante Meta ([[whatsapp]]). |
| `POST /api/webhooks/whatsapp` | Firma `X-Hub-Signature-256` (HMAC SHA-256) | Recibe estados (`sent`, `delivered`, `read`, `failed`) y actualiza `notificaciones_whatsapp` usando `service_role`. |
| `POST /api/cron/vencimientos` | Header `Authorization: Bearer <CRON_SECRET>` | Ejecuta el barrido diario de vencimientos y envía plantillas por Meta ([[tareas-programadas]]). |

## Regla de autorización en cada ruta
1. Verificar sesión (o firma/secreto en rutas de sistema).
2. Validar payload con **Zod** antes de cualquier lógica.
3. Verificar que el `tenant` esté en estado `'piloto'` o `'activo'` (no `'suspendido'`, [[ADR-008-cobro-qr-conciliacion-manual]]).
4. En mutaciones de negocio, nunca confiar en un `tenant_id` enviado por el cliente: derivarlo de la membresía verificada del usuario en `tenant_users`.

## Dependencias de supuestos abiertos (`S-xx`)
- **`S-04` (Roles `dueno` y `recepcion`):** La restricción `403` de `/api/panel/resumen` y `/api/planes` depende directamente de que existan exactamente estos dos roles.
- **`S-07` (Solo planes por fecha, sin pagos parciales):**
  - `POST /api/pagos` calcula un período completo sin saldos. Si la calle exige pagos parciales, cambia el contrato de entrada (recibir `monto_abonado`) y la lógica de vigencia.
  - Si se reabren **paquetes por clases** (>= 3 de 10 visitas), habrá que agregar `POST /api/asistencias` para registrar entradas y descontar clases.
- **`S-08` (Número central de WhatsApp):** `/api/webhooks/whatsapp` asume un único `verify_token` y `app_secret` central. Si en Fase 2 cada gimnasio tiene su WABA, habrá que rutear por `phone_number_id` al tenant correspondiente.

