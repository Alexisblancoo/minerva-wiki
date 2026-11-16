---
titulo: "ADR-001: Número central de WhatsApp y tope de avisos en MVP"
tipo: decision
estado: aceptada
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision]]"
  - "[[supuestos]]"
  - "[[ADR-002-alcance-mvp-planes-roles-y-pagos]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

**Por qué existe:** Documenta cómo operará el envío de avisos por WhatsApp en el MVP sin frenar la velocidad de lanzamiento ni asumir costos ilimitados.
**Para qué sirve:** Definir el flujo de remitente, el modelo de costos de mensajería y lo que queda diferido a Fase 2.
**Cómo se usa:** Referencia obligatoria al diseñar la integración con WhatsApp Cloud API, las plantillas de Meta y la estructura de precios en `negocio/`.

## Contexto
El plan fundacional exige usar únicamente la WhatsApp Cloud API oficial de Meta (`raw/fundacion/2026-11-13-plan-fundacional.md`). Sin embargo:
1. Conectar el número propio de cada gimnasio desde el MVP requiere onboarding individual por cliente (verificación, migración o número dedicado), lo que frena el lanzamiento del Piloto.
2. Los avisos de vencimiento se envían fuera de la ventana de 24 horas de atención al cliente, por lo que requieren plantillas de utilidad aprobadas por Meta y tienen costo por mensaje enviado.

## Opciones consideradas
1. **Número propio por gimnasio desde el MVP:** Mayor personalización, pero alto esfuerzo de onboarding y fricción para dueños que usan su número en la app de WhatsApp del teléfono.
2. **Número central de Minerva en el MVP (elegida):** Un solo número verificado operado por Minerva; el mensaje nombra al gimnasio y da el número del gimnasio para consultas.
3. **Cobrar mensajes aparte vs. absorberlos con tope:** Absorber dentro del abono con tope mensual por socio evita fricción comercial en el piloto y protege el margen.

## Decisión
- En el **MVP (Fase 1)**, todos los avisos salen desde **un número central de Minerva**.
- La plantilla del mensaje nombra explícitamente al gimnasio e indica a qué número debe escribir el socio para consultas.
- El **número propio por gimnasio** queda diferido a **Fase 2**.
- El **costo de los mensajes** de Meta lo absorbe Minerva dentro del abono mensual del gimnasio, con un **tope de avisos por socio al mes**.
- Tanto el valor exacto del tope como el precio del abono quedan marcados como `[PENDIENTE: investigar]` hasta obtener la tarifa real de plantillas de utilidad de Meta para Bolivia.

## Consecuencias
- **Positivas:** Desbloquea un solo setup de WhatsApp Cloud API para lanzar el Piloto rápido y mantiene predecible el precio para el gimnasio.
- **Negativas / Riesgos:** Los socios reciben recordatorios desde un número desconocido (mitigado nombrando al gimnasio en el texto) y no pueden responder directamente al gimnasio en ese mismo chat sin tocar el número indicado.
- **Pendientes:** Investigar la tarifa oficial de Meta para Bolivia antes de cerrar precios en `negocio/` y definir el texto de plantilla.

