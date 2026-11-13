---
titulo: "ADR-002: Alcance MVP (planes, roles, pagos, zona horaria, QR y hosting)"
tipo: decision
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision]]"
  - "[[supuestos]]"
  - "[[ADR-001-whatsapp-numero-central-y-tope]]"
  - "[[guion-visita]]"
  - "[[tablero-seguir-parar]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

**Por qué existe:** Resuelve las ambigüedades operativas del plan fundacional antes de salir a validar y diseñar la arquitectura.
**Para qué sirve:** Fijar qué entra y qué sale del MVP, cómo se manejan roles, fechas, cobros y qué debe decidirse antes del primer piloto pagado.
**Cómo se usa:** Usar como frontera estricta al redactar el modelo de datos, las historias de usuario y el guion de validación en Fase 0.

## Contexto
Al revisar `raw/fundacion/2026-11-13-plan-fundacional.md` surgieron cinco definiciones que cambian el modelo de datos, la seguridad y el costo operativo: planes por clases, roles de usuario, pagos parciales, zona horaria de vencimientos, conciliación de QR y restricciones del plan gratuito de Vercel.

## Decisiones tomadas
1. **Planes por clases (fuera del MVP):** El MVP soporta **solo planes por fecha** (ej. mensual, trimestral). Si **3 o más de los 10 negocios visitados** en Fase 0 piden planes por clases, se reabre esta decisión.
2. **Roles desde el MVP (2 roles):** Se incluyen los roles `dueno` y `recepcion`. El rol `recepcion` puede registrar ingresos (asistencia/check-in) y pagos, pero **no puede ver** el panel de ingresos totales del mes.
3. **Pagos parciales (fuera del MVP):** Cada pago registrado activa o extiende un **período completo**. No obstante, la tabla de pagos guardará el campo `monto` para no cerrar la puerta a pagos parciales o saldos en el futuro.
4. **Zona horaria:** Todas las fechas y marcas temporales se guardan en **UTC** en base de datos, y los cálculos de vencimiento y cortes diarios se realizan en **`America/La_Paz` (UTC-4)**.
5. **Cobro por QR a los gimnasios:** En **Fase 1**, la conciliación de pagos por QR de los gimnasios hacia Minerva será **manual**. La automatización queda como `[PENDIENTE: investigar]` para **Fase 2**.
6. **Hosting antes del primer piloto pagado:** El desarrollo inicial sin clientes puede hacerse en Vercel gratis. Sin embargo, como el plan gratuito de Vercel no admite uso comercial, **antes del primer piloto pagado** se creará un ADR específico para elegir entre **Vercel Pro** o una **alternativa cuyo plan gratuito permita uso comercial**, y se sumará el costo fijo mensual resultante en `negocio/`.

## Consecuencias
- **Positivas:** Evita construir un motor de descuento de clases y cuenta corriente en el MVP; protege la privacidad financiera del dueño frente a recepción; evita bugs de cambio de día por UTC.
- **Negativas / Riesgos:** Si la calle demuestra alta demanda de paquetes por clases o adelantos, habrá que ajustar el alcance tras Fase 0 (controlado en [[tablero-seguir-parar]]).
- **Acciones inmediatas:** Incorporar preguntas sobre quién controla la puerta, adelantos y paquetes por clases en [[guion-visita]].

