---
titulo: "Vertical candidato: clínicas (agenda y recordatorio de turnos)"
tipo: vertical
fuentes:
  - raw/verticales/2026-11-15-plantilla-clinicas-gemini.md
relacionadas:
  - "[[supuestos]]"
  - "[[guion-visita-clinicas]]"
  - "[[2026-11-15-plantilla-clinicas-gemini]]"
  - "[[competidor-agencia-sistemas-a-medida]]"
  - "[[ADR-005-whatsapp-cloud-api-oficial]]"
  - "[[ADR-011-construccion-mvp-antes-visitas]]"
  - "[[roadmap]]"
creado: 2026-11-15
actualizado: 2026-11-15
confianza: baja
---

**Por qué existe:** El fundador quiere tener abierta la opción de clínicas además de gimnasios.
**Para qué sirve:** Guardar la hipótesis, qué habría que construir y la condición para abrirla, sin distraer el MVP de gimnasios.
**Cómo se usa:** Hoy es solo una hipótesis. Se alimenta con conversaciones cortas en clínicas usando [[guion-visita-clinicas]]. No se escribe código de clínicas hasta cumplir la condición de apertura.

## Estado: en espera, sin código
- Es una apuesta del supuesto `S-11` (varios verticales sobre un núcleo común) en [[supuestos]].
- La única fuente es una plantilla de IA ([[2026-11-15-plantilla-clinicas-gemini]]): cero evidencia de calle.

## Hipótesis `[SUPUESTO]`
- Clínicas dentales y de estética chicas de Santa Cruz pierden turnos porque el paciente no avisa que no va (`S-13`).
- Hoy confirman a mano por WhatsApp y pagarían por un recordatorio automático con confirmación (`S-14`).
- Se puede vender agenda y recordatorios sin guardar datos clínicos (`S-15`).

## Qué se reutiliza del núcleo y qué es nuevo

```mermaid
flowchart LR
    subgraph Nucleo["Núcleo común (Hitos 1 y 4)"]
        T["tenants + roles + RLS"]
        W["WhatsApp Cloud API<br/>número central"]
        C["cron diario idempotente"]
    end
    subgraph Gim["Gimnasios (hoy)"]
        S["socios, planes, pagos,<br/>vencimientos"]
    end
    subgraph Cli["Clínicas (hipótesis)"]
        A["profesionales, pacientes,<br/>turnos sin solapamiento"]
        R["respuesta del paciente:<br/>confirma o cancela"]
    end
    Nucleo --> Gim
    Nucleo --> Cli
```

| Pieza | Gimnasios | Clínicas |
| --- | --- | --- |
| Multi-tenant, roles, RLS, login | Hito 1 | Se reutiliza igual |
| Entidad central | `socios` con vencimiento | `turnos` con fecha, hora y profesional |
| Regla dura | Cálculo de vigencias ([[ADR-012-regla-de-vigencias-y-renovacion]]) | Que dos turnos no se pisen (restricción en la base de datos) |
| WhatsApp | Aviso de una sola vía | **Ida y vuelta:** hay que leer la respuesta del paciente por el webhook |
| Cron | Barrido diario | Barrido 24 h antes de cada turno |

## Riesgos propios de este vertical
- **Datos de salud:** un turno ya revela que alguien es paciente de una clínica. Si se guarda el motivo de consulta, pasa a ser dato sensible. `[PENDIENTE: investigar]` qué exige la normativa boliviana.
- **Mensajes de ida y vuelta:** leer y responder al paciente es más complejo y más caro que el aviso de una vía de gimnasios. `[PENDIENTE: investigar]` tarifa de Meta para ese caso.
- **Competencia:** existen agendas médicas y la agencia de [[competidor-agencia-sistemas-a-medida]] vende sistemas a medida por rubro. `[PENDIENTE: investigar]` qué usan hoy las clínicas de Santa Cruz.
- **Foco:** abrir dos verticales antes de cerrar 3 pilotos en uno es la forma más común de no cerrar ninguno.

## Condición de apertura
Se escribe un ADR para abrir este vertical solo si se cumple una de estas dos:
1. Fase 0 de gimnasios cierra (3 pilotos) y el Hito 4 está operando, o
2. Fase 0 de gimnasios falla (menos de 3 de 10) **y** al menos 3 de 5 clínicas conversadas muestran el dolor con números.

## Validación barata mientras tanto
- Aprovechar las salidas a gimnasios para entrar a 3 a 5 clínicas cercanas con [[guion-visita-clinicas]] (10 minutos cada una).
- Cada conversación va a `raw/entrevistas/` con `vertical: clinica` y aparece en la vista "Por vertical" de `visitas.base`.
