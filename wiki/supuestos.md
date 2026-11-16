---
titulo: "Registro de supuestos"
tipo: supuesto
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision]]"
  - "[[2026-11-13-plan-fundacional]]"
  - "[[ADR-001-whatsapp-numero-central-y-tope]]"
  - "[[ADR-002-alcance-mvp-planes-roles-y-pagos]]"
  - "[[guion-visita]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: baja
---

**Por qué existe:** Centraliza todas las hipótesis no comprobadas del proyecto para evitar construir software sobre suposiciones falsas.
**Para qué sirve:** Medir en cada entrevista de campo qué partes del plan se confirman y cuáles deben cambiar.
**Cómo se usa:** Tras cada `INGERIR` de una entrevista o fuente, actualizar el estado de cada supuesto (`ABIERTO` | `VALIDADO` | `REFUTADO`) con su evidencia exacta.

## Supuestos del problema y mercado

| ID | Supuesto | Fuente origen | Estado | Evidencia / Notas |
| --- | --- | --- | --- | --- |
| S-01 | Los gimnasios chicos/medianos, boxes, pilates y academias controlan mensualidades con cuaderno, Excel o memoria. | `raw/fundacion/2026-11-13-plan-fundacional.md` | ABIERTO | `[PENDIENTE: investigar]` en las 10 visitas de Fase 0. |
| S-02 | Ese control manual causa socios vencidos que siguen entrando, cobros olvidados y desconocimiento de deuda total. | `raw/fundacion/2026-11-13-plan-fundacional.md` | ABIERTO | `[PENDIENTE: investigar]` en Fase 0. |
| S-03 | El dolor principal que motiva a pagar software es cobrar mensualidades/vencimientos (por encima de rutinas, horarios o captación de alumnos). | `raw/fundacion/2026-11-13-plan-fundacional.md` | ABIERTO | `[PENDIENTE: investigar]` en Fase 0. |
| S-04 | La operación diaria del gimnasio queda cubierta con dos roles (`dueno` y `recepcion` sin visibilidad financiera). | `raw/fundacion/2026-11-13-plan-fundacional.md`, [[ADR-002-alcance-mvp-planes-roles-y-pagos]] | ABIERTO | `[PENDIENTE: investigar]` en Fase 0 quién controla realmente la puerta y quién cobra. |
| S-05 | Los negocios aceptarán pagar una preventa o piloto antes de tener el producto terminado (meta: >= 3 de 10). | `raw/fundacion/2026-11-13-plan-fundacional.md` | ABIERTO | Criterio de salida de Fase 0. |

## Supuestos de producto y operación

| ID | Supuesto | Fuente origen | Estado | Evidencia / Notas |
| --- | --- | --- | --- | --- |
| S-06 | El MVP no requiere facturación SIAT, inventario, rutinas ni hardware de acceso para cerrar los primeros pilotos. | `raw/fundacion/2026-11-13-plan-fundacional.md` | ABIERTO | `[PENDIENTE: investigar]` si algún sub-nicho exige facturación o control físico. |
| S-07 | Los negocios aceptan iniciar con planes solo por fecha (mensual/trimestral) y pagos completos sin adelantos/parciales. | `raw/fundacion/2026-11-13-plan-fundacional.md`, [[ADR-002-alcance-mvp-planes-roles-y-pagos]] | ABIERTO | `[PENDIENTE: investigar]` en Fase 0 si aceptan adelantos o venden paquetes por clases (si >= 3 de 10 piden por clases, se reabre). |
| S-08 | Los avisos desde un número central de Minerva (WhatsApp Cloud API) son aceptados por los dueños y rentables con un tope mensual por socio. | `raw/fundacion/2026-11-13-plan-fundacional.md`, [[ADR-001-whatsapp-numero-central-y-tope]] | ABIERTO | `[PENDIENTE: investigar]` tarifa real de Meta para Bolivia para fijar tope y precio; validar objeciones en visitas. |
| S-09 | Existe un precio en bolivianos (cobrado por QR con conciliación manual en Fase 1) rentable para Minerva y atractivo para el gimnasio. | `raw/fundacion/2026-11-13-plan-fundacional.md`, [[ADR-002-alcance-mvp-planes-roles-y-pagos]] | ABIERTO | `[PENDIENTE: investigar]` disposición a pagar en Fase 0 y costo fijo de hosting comercial. Precio a probar desde 2026-11-15: 250 Bs/mes ([[ADR-013-precio-del-piloto]]); la cuenta en [[precios-y-costos]] da equilibrio con 2 a 4 gimnasios según el tipo de cambio, con cifras de costo sin confirmar. |
| S-10 | Los negocios querrán que el pago por QR de sus socios/clientes se verifique solo, y existe una forma viable de hacerlo en Bolivia. | `raw/competencia/2026-11-13-videos-agencia-sistemas-a-medida.md` | ABIERTO | La competencia lo promete ("pagado al instante", "el sistema valida el pago") sin explicar cómo ([[2026-11-13-videos-agencia]]). El MVP registra pagos a mano. `[PENDIENTE: investigar]` mecanismo real y si los dueños lo piden en las visitas. |
| S-11 | Minerva puede crecer como plataforma de varios verticales sobre un núcleo común (tenant, roles, cobros por QR, WhatsApp, panel) en vez de un solo vertical. | `[SUPUESTO]` idea del fundador, 2026-11-13, tras ver [[2026-11-13-videos-agencia]] | ABIERTO | Los videos muestran que otros venden el patrón en 4 rubros, pero no que haya demanda ni margen. Ver [[competidor-agencia-sistemas-a-medida]]. Observación del fundador (2026-11-13, sin cifras ni entrevistas): en Santa Cruz hay muchos billares y gimnasios, con un boom impulsado por TikTok. Es una señal de mercado grande, no de disposición a pagar por software. `[PENDIENTE: investigar]` conversar con 3 o 4 dueños de billar durante las visitas de Fase 0. |
| S-12 | Cuando un socio paga vencido, el gimnasio cuenta el nuevo período desde el día del pago (no desde la fecha anterior); cuando paga antes de vencer, no pierde días. | `[SUPUESTO]` del mantenedor, 2026-11-15, [[ADR-012-regla-de-vigencias-y-renovacion]] | ABIERTO | Sin evidencia. Pregunta agregada a `plantillas/entrevista-raw.md`. Si la calle dice lo contrario, cambia un solo punto de la regla. |

## Supuestos del vertical de clínicas (en espera)

Ver [[vertical-clinicas]]. La única fuente es una plantilla generada por IA ([[2026-11-15-plantilla-clinicas-gemini]]); ninguno tiene evidencia de calle.

| ID | Supuesto | Fuente origen | Estado | Evidencia / Notas |
| --- | --- | --- | --- | --- |
| S-13 | Clínicas dentales y de estética chicas de Santa Cruz pierden turnos porque el paciente no avisa, y esa hora vacía les cuesta plata medible. | `raw/verticales/2026-11-15-plantilla-clinicas-gemini.md` | ABIERTO | `[PENDIENTE: investigar]` con [[guion-visita-clinicas]] en 3 a 5 clínicas. |
| S-14 | Hoy recuerdan los turnos a mano por WhatsApp y pagarían por un recordatorio automático con confirmación. | `raw/verticales/2026-11-15-plantilla-clinicas-gemini.md` | ABIERTO | `[PENDIENTE: investigar]` cuánto tiempo les lleva y si ya pagan por algún sistema. |
| S-15 | Se puede vender agenda y recordatorios a clínicas sin guardar datos clínicos del paciente. | `[SUPUESTO]` del mantenedor, 2026-11-15 | ABIERTO | `[PENDIENTE: investigar]` qué datos necesitan para dar un turno y qué exige la normativa boliviana sobre datos de salud. |

