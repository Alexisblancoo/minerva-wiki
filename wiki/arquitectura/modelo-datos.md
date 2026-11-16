---
titulo: "Arquitectura: Modelo de datos (borrador MVP)"
tipo: arquitectura
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[multi-tenant-rls]]"
  - "[[rutas-servidor]]"
  - "[[tareas-programadas]]"
  - "[[ADR-002-alcance-mvp-planes-roles-y-pagos]]"
  - "[[ADR-004-datos-supabase-rls-y-zod]]"
  - "[[ADR-007-zona-horaria-utc-la-paz]]"
  - "[[ADR-008-cobro-qr-conciliacion-manual]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: media
---

**Por qué existe:** Define el esquema relacional en borrador para soportar el MVP multi-tenant de Minerva sin complejidad innecesaria.
**Para qué sirve:** Alinear tablas, llaves foráneas, índices e idempotencia antes de escribir la primera migración SQL en Fase 1.
**Cómo se usa:** Base para las políticas RLS en [[multi-tenant-rls]] y los contratos de [[rutas-servidor]]. No es código final de producción.

## Diagrama entidad-relación (MVP)

```mermaid
erDiagram
    tenants ||--o{ tenant_users : "tiene"
    tenants ||--o{ planes : "ofrece"
    tenants ||--o{ socios : "gestiona"
    tenants ||--o{ pagos : "registra"
    tenants ||--o{ notificaciones_whatsapp : "envia"
    socios ||--o{ pagos : "realiza"
    planes ||--o{ pagos : "aplica"
    socios ||--o{ notificaciones_whatsapp : "recibe"
    pagos ||--o{ notificaciones_whatsapp : "origina"
```

## Borrador de tablas (PostgreSQL / Supabase)

Todas las tablas de negocio incluyen `tenant_id` (`uuid NOT NULL REFERENCES tenants(id)`), marcas temporales en UTC (`timestamptz`) y fechas de vigencia como `date` calculadas en `America/La_Paz` ([[ADR-007-zona-horaria-utc-la-paz]]).

### 1. `tenants` (gimnasios / clientes de Minerva)
- `id` (`uuid`, PK)
- `nombre` (`text`, not null) — usado en la plantilla de WhatsApp ([[ADR-001-whatsapp-numero-central-y-tope]])
- `telefono_contacto` (`text`, not null) — número del gimnasio al que el socio escribe para consultas
- `estado_suscripcion` (`text`: `'piloto' | 'activo' | 'suspendido'`) — actualizado manualmente por QR en Fase 1 ([[ADR-008-cobro-qr-conciliacion-manual]])
- `vigencia_hasta` (`date`, nullable)
- `created_at` (`timestamptz`, default `now()`)

### 2. `tenant_users` (usuarios vinculados a Supabase Auth)
- `id` (`uuid`, PK)
- `tenant_id` (`uuid`, FK -> `tenants.id`)
- `user_id` (`uuid`, FK -> `auth.users.id`)
- `rol` (`text`: `'dueno' | 'recepcion'`) — según [[ADR-002-alcance-mvp-planes-roles-y-pagos]]
- `activo` (`boolean`, default `true`)
- `created_at` (`timestamptz`, default `now()`)
- *Restricción:* `UNIQUE (tenant_id, user_id)`

### 3. `planes` (solo planes por fecha en MVP)
- `id` (`uuid`, PK)
- `tenant_id` (`uuid`, FK -> `tenants.id`)
- `nombre` (`text`, not null — ej. "Mensual", "Trimestral")
- `duracion_unidad` (`text`: `'dias' | 'meses'`, not null) y `duracion_cantidad` (`integer`, not null, > 0) — meses calendario o días, según [[ADR-012-regla-de-vigencias-y-renovacion]]
- `precio_bs` (`numeric(10,2)`, not null)
- `activo` (`boolean`, default `true`)
- `created_at` (`timestamptz`, default `now()`)

### 4. `socios`
- `id` (`uuid`, PK)
- `tenant_id` (`uuid`, FK -> `tenants.id`)
- `nombre_completo` (`text`, not null)
- `telefono_whatsapp` (`text`, not null — formato E.164 `+591...`)
- `documento` (`text`, nullable — CI opcional para búsqueda rápida)
- `estado` (`text`: `'activo' | 'inactivo'`)
- `fecha_vencimiento_actual` (`date`, nullable — desnormalizada/actualizada al registrar pago para consulta en < 10 s)
- `created_at` (`timestamptz`, default `now()`)
- *Índices:* `(tenant_id, nombre_completo)` y `(tenant_id, fecha_vencimiento_actual)`.

### 5. `pagos` (período completo, guarda monto)
- `id` (`uuid`, PK)
- `tenant_id` (`uuid`, FK -> `tenants.id`)
- `socio_id` (`uuid`, FK -> `socios.id`)
- `plan_id` (`uuid`, FK -> `planes.id`)
- `registrado_por` (`uuid`, FK -> `auth.users.id`)
- `monto_bs` (`numeric(10,2)`, not null — guardado aunque no haya parciales, [[ADR-002-alcance-mvp-planes-roles-y-pagos]])
- `metodo` (`text`: `'efectivo' | 'qr' | 'transferencia' | 'otro'`)
- `fecha_inicio` (`date`, not null — en `America/La_Paz`)
- `fecha_vencimiento` (`date`, not null — calculada en `America/La_Paz`)
- `paid_at` (`timestamptz`, not null, default `now()` — UTC)

### 6. `notificaciones_whatsapp` (registro, tope e idempotencia)
- `id` (`uuid`, PK)
- `tenant_id` (`uuid`, FK -> `tenants.id`)
- `socio_id` (`uuid`, FK -> `socios.id`)
- `pago_id` (`uuid`, FK -> `pagos.id`, nullable)
- `tipo_aviso` (`text`: `'por_vencer' | 'vencido_hoy'`)
- `fecha_objetivo` (`date`, not null — fecha de vencimiento que disparó el aviso)
- `meta_message_id` (`text`, nullable — devuelto por Meta para cruzar estados en webhook)
- `estado` (`text`: `'pendiente' | 'enviado' | 'entregado' | 'leido' | 'fallido'`)
- `sent_at` (`timestamptz`, nullable — UTC)
- *Restricción de idempotencia:* `UNIQUE (tenant_id, socio_id, tipo_aviso, fecha_objetivo)` para evitar envíos duplicados si el cron reintenta.

## Dependencias de supuestos abiertos (`S-xx`)
- **`S-07` (Solo planes por fecha y pagos completos):**
  - Si >= 3 de 10 negocios piden **paquetes por clases**, `planes` necesita `tipo_plan` + `cantidad_clases`, `socios` necesita `clases_restantes` y se agrega tabla `asistencias` para descontar/revertir clases.
  - Si la calle obliga a **adelantos / pagos parciales**, `pagos` (que ya guarda `monto_bs`) deberá vincularse a una tabla `membresias` o `cuentas_por_cobrar` con `saldo_pendiente`.
- **`S-04` (Dos roles `dueno` y `recepcion`):** Si aparece un rol adicional (ej. entrenador) o múltiples sucursales por dueño, `tenant_users` necesitará nuevos valores de `rol` o `sucursal_id`.
- **`S-08` (Número central y tope mensual):** Si cada gimnasio termina usando su propio WABA en el futuro, `tenants` requerirá campos `waba_phone_number_id` y `meta_token_ref`.
- **`S-06` (Sin SIAT ni hardware):** Si se agregara facturación SIAT, `pagos` requeriría datos fiscales del socio (`nit_ci`, `razon_social`) y tabla de facturas.

