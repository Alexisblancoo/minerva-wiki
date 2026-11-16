---
titulo: "Tablero Seguir / Parar — Fase 0 (Validación)"
tipo: validacion
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision]]"
  - "[[supuestos]]"
  - "[[guion-visita]]"
  - "[[ADR-002-alcance-mvp-planes-roles-y-pagos]]"
  - "[[ADR-011-construccion-mvp-antes-visitas]]"
creado: 2026-11-13
actualizado: 2026-11-15
confianza: alta
---

**Por qué existe:** Mide objetivamente el avance de Fase 0 para decidir con datos si se sigue a Fase 1 o se replantea el nicho.
**Para qué sirve:** Evitar sesgo de confirmación tras las visitas en frío y controlar los gatillos de alcance definidos en [[ADR-002-alcance-mvp-planes-roles-y-pagos]].
**Cómo se usa:** No se edita a mano. Cada `INGERIR` de una entrevista crea una página de negocio visitado y la tabla de abajo se actualiza sola. Contar contra las metas.

## Marcador (se calcula solo)
Cada grupo de la tabla muestra cuántos negocios hay en ese estado. Hoy: 0 visitas.

![[visitas.base#Tablero Fase 0]]

## Metas y umbrales

| Métrica | Dónde se ve | Meta / Umbral |
| --- | --- | --- |
| Negocios visitados (gimnasios) | Vista "Por vertical", grupo `gimnasio` | 10 |
| Pilotos cerrados (seña QR o confirmación escrita) | Vista "Pilotos cerrados" | >= 3 |
| Piden paquetes por clases | Vista "Gatillo: piden clases" | >= 3 reabre [[ADR-002-alcance-mvp-planes-roles-y-pagos]] |
| Aceptan adelantos / pagos parciales | Columna "Adelantos" | Monitoreo |
| Tienen recepción o staff distinto del dueño | Columna "Tiene staff" | Monitoreo |
| Interesados sin cerrar | Vista "Seguimiento pendiente" | Cada uno con próximo paso y fecha |

Las conversaciones en clínicas o billares aparecen en la vista "Por vertical" y **no cuentan** para las 10 visitas ni para los 3 pilotos.

## Reglas de decisión (Seguir / Parar)
- **Criterio de piloto cerrado:** Un piloto cuenta como cerrado (`estado: piloto-cerrado`) **solo con seña pagada por QR o confirmación escrita por WhatsApp** (con monto y fecha de inicio). Un "sí" verbal **no cuenta** y queda como `interesado`.
- **SEGUIR A FASE 1:** Al completar 10 visitas, **>= 3 negocios cierran** un piloto o preventa bajo ese criterio (`raw/fundacion/2026-11-13-plan-fundacional.md`).
- **REABRIR ALCANCE DE CLASES:** Si **>= 3 de 10 negocios** venden y piden paquetes por clases, se reabre [[ADR-002-alcance-mvp-planes-roles-y-pagos]] antes de pasar a Fase 1.
- **PARAR / REPLANTEAR NICHO:** Si con 10 visitas **menos de 3 aceptan pagar**, se detiene la construcción de `minerva-app` (no se empieza el Hito 4) y se replantea el nicho o el problema. El código de los Hitos 1 a 3 ya escrito es el riesgo aceptado en [[ADR-011-construccion-mvp-antes-visitas]]; no se defiende.
