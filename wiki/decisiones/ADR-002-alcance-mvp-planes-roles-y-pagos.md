---
titulo: "ADR-002: Alcance MVP (planes, roles y pagos)"
tipo: decision
estado: aceptada
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision]]"
  - "[[supuestos]]"
  - "[[ADR-001-whatsapp-numero-central-y-tope]]"
  - "[[ADR-007-zona-horaria-utc-la-paz]]"
  - "[[ADR-008-cobro-qr-conciliacion-manual]]"
  - "[[ADR-009-hosting-y-regla-comercial]]"
  - "[[guion-visita]]"
  - "[[tablero-seguir-parar]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

**Por qué existe:** Delimita qué entra y qué queda fuera del alcance funcional del MVP en planes, roles y pagos.
**Para qué sirve:** Evitar sobre-ingeniería en Fase 1 manteniendo puertas abiertas en el modelo de datos.
**Cómo se usa:** Usar como frontera estricta al diseñar [[modelo-datos]], [[multi-tenant-rls]] y [[guion-visita]].

## Contexto
Al revisar `raw/fundacion/2026-11-13-plan-fundacional.md` surgieron tres definiciones funcionales críticas para no trabar el MVP: cómo manejar paquetes por clases, quién opera el sistema en recepción y si existen pagos parciales.

## Decisiones tomadas
1. **Planes por clases (fuera del MVP):** El MVP soporta **solo planes por fecha** (ej. mensual, trimestral). Si **3 o más de los 10 negocios visitados** en Fase 0 piden planes por clases, se reabre esta decisión.
2. **Roles desde el MVP (2 roles):** Se incluyen los roles `dueno` y `recepcion`. El rol `recepcion` puede registrar ingresos (control de puerta) y pagos, pero **no puede ver** el panel de ingresos totales del mes.
3. **Pagos parciales (fuera del MVP):** Cada pago registrado activa o extiende un **período completo**. No obstante, la tabla de pagos guardará el campo `monto` para no cerrar la puerta a pagos parciales o saldos en el futuro.

## Consecuencias
- **Positivas:** Evita construir un motor de descuento de clases por asistencia y una cuenta corriente de saldos en el MVP; protege la privacidad financiera del dueño frente a recepción.
- **Negativas / Riesgos:** Si la calle demuestra alta demanda de paquetes por clases o adelantos, habrá que ajustar el alcance tras Fase 0 (controlado en [[tablero-seguir-parar]]).
- **Nota:** Zona horaria, cobro por QR y hosting se documentan por separado en [[ADR-007-zona-horaria-utc-la-paz]], [[ADR-008-cobro-qr-conciliacion-manual]] y [[ADR-009-hosting-y-regla-comercial]].
