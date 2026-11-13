---
titulo: "Tablero Seguir / Parar — Fase 0 (Validación)"
tipo: supuesto
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision]]"
  - "[[supuestos]]"
  - "[[guion-visita]]"
  - "[[ADR-002-alcance-mvp-planes-roles-y-pagos]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

**Por qué existe:** Mide objetivamente el avance de Fase 0 para decidir con datos si se pasa a construir el MVP o se replantea el nicho.
**Para qué sirve:** Evitar sesgo de confirmación tras las visitas en frío y controlar los gatillos de alcance definidos en [[ADR-002-alcance-mvp-planes-roles-y-pagos]].
**Cómo se usa:** Actualizar después de cada `INGERIR` de una entrevista en `raw/entrevistas/`.

## Marcador actual (Fase 0)

| Métrica | Actual | Meta / Umbral | Estado |
| --- | --- | --- | --- |
| Negocios visitados | 0 | 10 | EN CURSO |
| Aceptan piloto pagado o preventa (con seña QR o confirmación escrita) | 0 | >= 3 | PENDIENTE |
| Piden paquetes por clases (gatillo [[ADR-002-alcance-mvp-planes-roles-y-pagos]]) | 0 | >= 3 (reabre alcance) | PENDIENTE |
| Aceptan adelantos / pagos parciales | 0 | Monitoreo | PENDIENTE |
| Tienen recepción/staff distinto del dueño | 0 | Monitoreo | PENDIENTE |

## Registro de negocios visitados

| # | Fecha | Negocio | Rubro | Control actual | Pide clases | Acepta adelantos | Piloto / Preventa | Página |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | — | `[PENDIENTE]` | — | — | — | — | — | — |

## Reglas de decisión (Seguir / Parar)
- **Criterio de piloto cerrado:** Un piloto cuenta como cerrado **solo con seña pagada por QR o confirmación escrita por WhatsApp** (con monto y fecha de inicio). Un "sí" verbal **no cuenta**.
- **SEGUIR A FASE 1:** Al completar 10 visitas, **>= 3 negocios cierran** un piloto o preventa bajo ese criterio (`raw/fundacion/2026-11-13-plan-fundacional.md`).
- **REABRIR ALCANCE DE CLASES:** Si **>= 3 de 10 negocios** venden y piden paquetes por clases, se reabre [[ADR-002-alcance-mvp-planes-roles-y-pagos]] antes de diseñar el modelo de datos final.
- **PARAR / REPLANTEAR NICHO:** Si con 10 visitas **menos de 3 aceptan pagar** piloto o preventa, **no se escribe código** del MVP actual y se replantea el nicho o el problema (`raw/fundacion/2026-11-13-plan-fundacional.md`).

