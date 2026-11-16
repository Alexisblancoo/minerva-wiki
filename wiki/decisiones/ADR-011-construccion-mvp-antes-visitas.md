---
titulo: "ADR-011: Construcción del MVP antes de completar visitas de Fase 0"
tipo: decision
estado: aceptada
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision]]"
  - "[[roadmap]]"
  - "[[supuestos]]"
  - "[[plan-construccion]]"
  - "[[guion-visita]]"
  - "[[ADR-010-demo-desechable-fase-0]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

**Por qué existe:** Registra el cambio de estrategia para construir el MVP real hasta el Hito 3 antes de salir a las 10 visitas en frío de Fase 0.
**Para qué sirve:** Documentar explícitamente el riesgo aceptado, el orden de los 4 hitos, el límite de 3 semanas y qué no cambia en Fase 0.
**Cómo se usa:** Guía de gobierno para [[plan-construccion]], [[roadmap]] y el repositorio externo `minerva-app`.

## Contexto
Inicialmente se definió no escribir código de producto en Fase 0 (`raw/fundacion/2026-11-13-plan-fundacional.md`), luego flexibilizado con una demo desechable en [[ADR-010-demo-desechable-fase-0]]. El fundador decide ir directo a construir el MVP real en el repositorio separado `minerva-app` para salir a la calle mostrando el sistema funcionando.

## Decisión
1. **Construcción inmediata del MVP en `minerva-app`:** Se reemplaza [[ADR-010-demo-desechable-fase-0]] (no se construye demo desechable; se programa el producto real fuera de esta bóveda).
2. **Orden de construcción en 4 hitos (ver [[plan-construccion]]):**
   - **Hito 1, Base:** Next.js + Supabase, login, tabla de negocios (`tenants`), roles `dueno` y `recepcion`, RLS funcionando.
   - **Hito 2, Núcleo:** Socios, planes por fecha, registro de pagos y vencimiento calculado en `America/La_Paz`.
   - **Hito 3, Uso diario:** Búsqueda en puerta con estado al día/vencido y panel del dueño. **Al terminar el Hito 3 se sale a la calle.**
   - **Hito 4, Avisos:** WhatsApp Cloud API y barrido diario de vencimientos.
3. **Límite estricto de tiempo:** Si el **Hito 3 no está listo en 3 semanas**, se detiene la construcción y se revisa el alcance con el mantenedor de la wiki.
4. **Lo que no cambia en Fase 0:** Fase 0 solo se cierra con **3 pilotos cerrados** (seña pagada por QR o confirmación escrita por WhatsApp, ver [[tablero-seguir-parar]]). Las visitas se hacen al terminar el Hito 3, mostrando el **sistema real** en lugar de la demo (siempre después de las preguntas diagnósticas, ver [[guion-visita]]).

## Riesgo aceptado (sin suavizar)
- **Se programa sobre supuestos sin validar (`S-01` a `S-09` siguen `ABIERTO` en [[supuestos]]).**
- Si las 10 visitas en calle refutan supuestos clave (por ejemplo: que el dolor principal no sea cobranza, que exijan paquetes por clases en >= 3 de 10 negocios, que necesiten adelantos/pagos parciales o facturación SIAT), **el código ya escrito en `minerva-app` deberá reescribirse o descartarse**, y se habrá invertido hasta 3 semanas de desarrollo antes de tener evidencia de mercado.

## Consecuencias
- **Positivas:** Se evita tirar código de una demo desechable y se llega a la visita en frío con software real operable.
- **Negativas:** Mayor costo hundido antes de validar; exige disciplina férrea en el límite de 3 semanas para el Hito 3 y honestidad total para no defender el código si la calle lo contradice.

