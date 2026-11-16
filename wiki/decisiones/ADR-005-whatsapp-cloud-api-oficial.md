---
titulo: "ADR-005: Uso exclusivo de WhatsApp Cloud API oficial de Meta"
tipo: decision
estado: aceptada
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[whatsapp]]"
  - "[[ADR-001-whatsapp-numero-central-y-tope]]"
  - "[[rutas-servidor]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

**Por qué existe:** Fija la política estricta sobre el canal de mensajería para evitar bloqueos de números o caídas del servicio.
**Para qué sirve:** Prohibir integraciones no oficiales y encauzar el diseño del webhook y envío de plantillas en [[whatsapp]].
**Cómo se usa:** Consultar antes de evaluar cualquier librería de automatización de WhatsApp.

## Contexto
El aviso automático de vencimientos es parte central de la propuesta de valor (`raw/fundacion/2026-11-13-plan-fundacional.md`). Existen librerías no oficiales basadas en WhatsApp Web, pero implican riesgo alto de baneo del número.

## Opciones consideradas
1. **APIs no oficiales / scraping de WhatsApp Web (descartada):** Riesgo de baneo permanente del número y fragilidad ante cambios de Meta.
2. **WhatsApp Cloud API oficial de Meta (elegida):** Canal oficial, webhook estable y cumplimiento de términos.

## Decisión
- Se utilizará **únicamente la WhatsApp Cloud API oficial de Meta**.
- Queda **prohibida** cualquier API no oficial.
- En el MVP opera bajo las reglas de [[ADR-001-whatsapp-numero-central-y-tope]] (número central de Minerva y tope mensual por socio).

## Consecuencias
- **Positivas:** Cero riesgo de baneo por automatización no autorizada y arquitectura limpia basada en webhooks HTTPS.
- **Negativas / Riesgos:** Requiere aprobación previa de plantillas de utilidad en Meta y tiene costo por mensaje enviado fuera de la ventana de 24 h (`[PENDIENTE: investigar]` tarifa exacta para Bolivia).

