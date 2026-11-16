---
titulo: "ADR-009: Hosting de la aplicación y regla de uso comercial"
tipo: decision
estado: aceptada
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision]]"
  - "[[vision-general]]"
  - "[[ADR-006-tareas-programadas-cron]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

**Por qué existe:** Corrige el plan fundacional frente a la restricción comercial del plan gratuito de Vercel.
**Para qué sirve:** Definir dónde se desarrolla sin costo y en qué momento exacto debe tomarse la decisión de hosting comercial.
**Cómo se usa:** Bloqueante operativo antes de pasar el primer cliente piloto a producción.

## Contexto
`raw/fundacion/2026-11-13-plan-fundacional.md` proponía usar el plan gratuito de Vercel durante el piloto. Sin embargo, el plan Hobby (gratuito) de Vercel no admite uso comercial.

## Decisión
1. **Desarrollo sin clientes:** Se puede desarrollar y probar en el plan gratuito de Vercel mientras no existan clientes pagando ni operación comercial.
2. **Antes del primer piloto pagado:** Se abrirá y cerrará un ADR dedicado para elegir entre **Vercel Pro** o una **alternativa cuyo plan gratuito sí permita uso comercial** (p. ej. `[PENDIENTE: investigar]` alternativas compatibles con Next.js App Router y su costo/límites).
3. **Impacto financiero:** El costo fijo mensual del hosting elegido (junto con el plan pago de Supabase con backups desde el primer cliente que paga) deberá sumarse explícitamente en `wiki/negocio/` antes de fijar el precio final del piloto.

## Consecuencias
- **Positivas:** Cumple términos de servicio desde el primer cobro y evita costos fijos sorpresa en `negocio/`.
- **Negativas / Riesgos:** Introduce una tarea obligatoria previa al lanzamiento de Fase 1 (evaluar alternativas vs. Vercel Pro).

