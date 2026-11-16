---
titulo: "ADR-007: Zona horaria (almacenamiento UTC y vencimientos en America/La_Paz)"
tipo: decision
estado: aceptada
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[modelo-datos]]"
  - "[[tareas-programadas]]"
  - "[[ADR-002-alcance-mvp-planes-roles-y-pagos]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

**Por qué existe:** Evita desfases de un día en vencimientos y reportes nocturnos por diferencia horaria entre servidores (UTC) y Bolivia (UTC-4).
**Para qué sirve:** Fijar la regla única de manejo de fechas y horas en base de datos, servidor y UI.
**Cómo se usa:** Aplicar en todas las columnas `timestamptz` / `date`, cálculos de renovación y hora de disparo del cron diario.

## Contexto
Los servidores cloud y PostgreSQL operan por defecto en UTC. En Santa Cruz de la Sierra (`America/La_Paz`, UTC-4), un pago registrado a las 21:00 hora local ya es el día siguiente en UTC (01:00 UTC), lo que corrompería fechas de vencimiento y cierres del mes si no se separa almacenamiento de cálculo local.

## Decisión
- **Almacenamiento de instantes:** Todos los `created_at` / `paid_at` / `sent_at` se guardan en **UTC** (`timestamptz`).
- **Cálculo de negocio:** Las fechas de vigencia (`fecha_inicio`, `fecha_vencimiento` como `date`), los cortes diarios de vencimiento, el panel de ingresos del mes y la hora de ejecución del cron se calculan en **`America/La_Paz`**.

## Consecuencias
- **Positivas:** Un pago a las 22:00 en Santa Cruz cuenta en el día y mes correctos; el cron diario nunca avisa un día antes o después por error de UTC.
- **Negativas / Riesgos:** Toda conversión en servidor/UI debe usar explícitamente `America/La_Paz` y nunca la zona horaria del navegador o del servidor por defecto.

