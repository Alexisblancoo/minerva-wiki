---
titulo: "ADR-012: Regla de cálculo de vigencias y renovación"
tipo: decision
estado: aceptada
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[modelo-datos]]"
  - "[[rutas-servidor]]"
  - "[[supuestos]]"
  - "[[ADR-002-alcance-mvp-planes-roles-y-pagos]]"
  - "[[ADR-007-zona-horaria-utc-la-paz]]"
  - "[[T20-calculo-vigencias]]"
creado: 2026-11-15
actualizado: 2026-11-15
confianza: media
---

**Por qué existe:** [[modelo-datos]] dejaba sin definir si un plan dura días o meses calendario y desde cuándo corre una renovación.
**Para qué sirve:** Fijar una sola regla para que la lógica de vencimientos (zona crítica) se programe y se pruebe una vez.
**Cómo se usa:** Es el contrato de la tarea [[T20-calculo-vigencias]] y de `POST /api/pagos` en [[rutas-servidor]].

## Contexto
`planes.duracion_dias` figuraba "a fijar en producto". Un "mensual" de 30 días se desfasa del calendario (31 de enero + 30 días = 2 de marzo), y la renovación no decía si el período corre desde el pago o desde el vencimiento anterior.

## Opciones consideradas
1. **Solo días** (`duracion_dias`): simple, pero el mensual no cae el mismo día cada mes.
2. **Solo meses calendario:** natural para mensualidades, pero no sirve para pases de 7 o 15 días.
3. **Unidad + cantidad** (`dias` o `meses`): cubre ambos casos con una sola función.

## Decisión
1. **Duración del plan:** `duracion_unidad` (`'dias' | 'meses'`) y `duracion_cantidad` (entero > 0). Reemplaza a `duracion_dias` en [[modelo-datos]].
2. **Meses calendario:** se conserva el número de día; si el mes destino no lo tiene, se recorta al último día (31 de enero + 1 mes = 28 o 29 de febrero).
3. **Vencimiento inclusivo:** `fecha_vencimiento = fecha_inicio + duración`. El socio está **al día mientras hoy <= fecha_vencimiento**, con "hoy" en `America/La_Paz` ([[ADR-007-zona-horaria-utc-la-paz]]).
4. **Renovación:**
   - Si paga **al día** (hoy <= vencimiento actual): el nuevo período empieza en el vencimiento actual. No pierde días por pagar antes.
   - Si paga **vencido** o es su primer pago: el nuevo período empieza hoy.
5. Las fechas de vigencia viajan como texto `AAAA-MM-DD`. Nunca se usa la hora local del servidor.

## Consecuencias
- **Positivas:** Una función pura, sin base de datos, con pruebas completas antes de que exista la tabla `pagos`.
- **Negativas (lo que sacrificamos):** Dos columnas en vez de una en `planes`. El socio que paga tarde "gana" los días que estuvo vencido, porque su mes corre desde el pago.

## Supuestos de los que depende
- **`S-12`:** que los gimnasios cuenten el mes desde el día del pago cuando el socio paga tarde. Si en las visitas cuentan desde la fecha anterior, se cambia el punto 4 (un solo `if` y sus pruebas).
