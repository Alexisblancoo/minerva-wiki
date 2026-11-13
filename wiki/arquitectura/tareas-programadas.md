---
titulo: "Arquitectura: Tareas programadas (barrido diario de vencimientos)"
tipo: arquitectura
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[modelo-datos]]"
  - "[[rutas-servidor]]"
  - "[[whatsapp]]"
  - "[[ADR-006-tareas-programadas-cron]]"
  - "[[ADR-007-zona-horaria-utc-la-paz]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: media
---

**Por qué existe:** Explica cómo corre el proceso diario que detecta vencimientos y dispara avisos sin duplicar mensajes ni fallar por huso horario.
**Para qué sirve:** Definir el flujo de ejecución, la ventana horaria en Bolivia y las garantías de idempotencia del cron.
**Cómo se usa:** Guía para implementar `/api/cron/vencimientos` y configurar el disparador en el hosting elegido.

## Flujo diario de ejecución

Según [[ADR-006-tareas-programadas-cron]], toda la lógica vive en `POST /api/cron/vencimientos` (TypeScript) y se dispara **una vez al día**.

```mermaid
flowchart TD
    T["Disparador Cron diario (mañana America/La_Paz)"] -->|"Authorization: Bearer CRON_SECRET"| EP["POST /api/cron/vencimientos"]
    EP --> TZ["Calcula 'hoy' y 'hoy + N días' en America/La_Paz"]
    TZ --> Q["Consulta tenants activos/piloto y socios por vencer"]
    Q --> TOP{"¿Supera tope mensual<br/>del socio?"}
    TOP -->|"Sí"| SKIP["Omitir envío"]
    TOP -->|"No"| IDEMP{"¿Ya existe registro en<br/>notificaciones_whatsapp?"}
    IDEMP -->|"Sí"| SKIP
    IDEMP -->|"No"| SEND["Enviar plantilla Meta Cloud API"]
    SEND --> LOG["Insertar en notificaciones_whatsapp (UTC)"]
```

## Reglas operativas
1. **Horario objetivo (`America/La_Paz`, [[ADR-007-zona-horaria-utc-la-paz]]):** El barrido debe correr en la mañana hora local de Bolivia (ej. entre 08:00 y 10:00 `America/La_Paz`, equivalente a 12:00–14:00 UTC) para no despertar socios de madrugada ni avisar al final del día.
2. **Idempotencia estricta:** La restricción `UNIQUE (tenant_id, socio_id, tipo_aviso, fecha_objetivo)` en `notificaciones_whatsapp` garantiza que, incluso si el cron se ejecuta dos veces el mismo día por un reintento del proveedor, **nunca** se envía un segundo WhatsApp por el mismo vencimiento.
3. **Tenants suspendidos:** Solo se procesan `tenants` con `estado_suscripcion IN ('piloto', 'activo')` ([[ADR-008-cobro-qr-conciliacion-manual]]).
4. **Resiliencia por lote:** Si falla el envío a un socio puntual (ej. número inválido), se registra `estado = 'fallido'` y el bucle continúa con el resto de socios y tenants.

## Dependencias de supuestos abiertos (`S-xx`)
- **`S-08` (Tope mensual y número central):** La verificación de tope mensual y el envío centralizado dependen de [[ADR-001-whatsapp-numero-central-y-tope]]. El número exacto de días de anticipación (ej. 3 días antes + el mismo día) se terminará de validar con los dueños en Fase 0.
- **`S-07` (Solo planes por fecha):** El cron solo consulta `socios.fecha_vencimiento_actual`. Si se agregaran paquetes por clases, el aviso de clases restantes debería dispararse por evento (al descontar una clase) y no solo por cron diario.
- **Dependencia de [[ADR-009-hosting-y-regla-comercial]]:** El disparador exacto del cron (cron nativo del hosting comercial vs. `pg_cron` + `pg_net` de Supabase) se cerrará cuando se elija el hosting antes del primer piloto pagado.

