---
titulo: "ADR-010: Demo desechable en Fase 0 para mostrar al final de la visita"
tipo: decision
estado: reemplazada
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision]]"
  - "[[guion-visita]]"
  - "[[tablero-seguir-parar]]"
  - "[[ADR-002-alcance-mvp-planes-roles-y-pagos]]"
  - "[[ADR-011-construccion-mvp-antes-visitas]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

> **ESTADO: REEMPLAZADO por [[ADR-011-construccion-mvp-antes-visitas]].** Se decidió construir directamente el MVP en `minerva-app` hasta el Hito 3 (máximo 3 semanas) y mostrar el sistema real en las visitas de Fase 0 en lugar de una demo desechable.

**Por qué existe:** Permite mostrar algo tangible en el celular al cierre de las visitas en frío sin violar la velocidad de Fase 0 ni empezar a construir el producto antes de validar.
**Para qué sirve:** Definir exactamente qué incluye, cuánto tiempo máximo toma y qué queda prohibido en la demo desechable.
**Cómo se usa:** Referencia obligatoria para construir la demo en un repo externo y para usarla en el momento correcto dentro de [[guion-visita]].

## Contexto
En visitas en frío, describir un software solo con palabras dificulta que el dueño visualice el valor y se comprometa a pagar un piloto o preventa. Al mismo tiempo, la regla original de no escribir código en Fase 0 busca evitar construir arquitectura real antes de validar el mercado (`raw/fundacion/2026-11-13-plan-fundacional.md`).

## Opciones consideradas
1. **Cero código / solo conversación:** Menor esfuerzo, pero más difícil cerrar preventas en frío.
2. **Empezar el MVP real con Supabase y WhatsApp:** Alto riesgo de construir semanas sobre supuestos no validados.
3. **Demo desechable de 3 pantallas en máximo 3 días (elegida):** Tangible en el celular al final de la entrevista, sin infraestructura ni código reutilizable.

## Decisión
- En **Fase 0** se permite construir una **demo desechable**: un prototipo navegable con datos inventados, pensado para celular, para mostrar **al final** de cada visita (después de las preguntas diagnósticas, nunca antes).
- **Alcance estricto (3 pantallas):**
  1. Panel de quién debe.
  2. Búsqueda de socio con estado al día / vencido.
  3. Aviso de WhatsApp simulado.
- **Restricciones técnicas:** Sin login, sin base de datos y sin integración real de WhatsApp.
- **Límite de tiempo:** **3 días de trabajo como máximo**.
- **Separación del producto:** Vive fuera de esta bóveda y **su código no se reutiliza** en Fase 1.
- **Criterio de salida intacto:** El criterio de salida de Fase 0 no cambia (visitar 10 negocios y lograr >= 3 que acepten pagar piloto o preventa).

## Consecuencias
- **Positivas:** Facilita la conversación de cierre/preventa en [[guion-visita]] con un costo acotado a 3 días.
- **Negativas / Riesgos:** Riesgo de sesgar la entrevista si se muestra antes de tiempo (mitigado en [[guion-visita]]) o de encariñarse con el código desechable (mitigado por la regla de no reutilizarlo).

