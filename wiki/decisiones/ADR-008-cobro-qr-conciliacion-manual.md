---
titulo: "ADR-008: Cobro a gimnasios en Bs por QR con conciliación manual en Fase 1"
tipo: decision
estado: aceptada
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision]]"
  - "[[supuestos]]"
  - "[[modelo-datos]]"
  - "[[ADR-002-alcance-mvp-planes-roles-y-pagos]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

**Por qué existe:** Separa el cobro de Minerva a sus clientes (los gimnasios) en Fase 1 de la automatización completa requerida recién en Fase 2.
**Para qué sirve:** Permitir cobrar pilotos/preventas en bolivianos por QR desde el día 1 sin integrar pasarelas de pago complejas.
**Cómo se usa:** Referencia para la gestión operativa de Fase 1 y para el diseño mínimo de estado de suscripción del tenant.

## Contexto
El plan define que el cobro a los clientes de Minerva es en bolivianos por QR (`raw/fundacion/2026-11-13-plan-fundacional.md`). En Fase 1 solo habrá de 1 a 3 negocios pagando, mientras que Fase 2 apunta a cobro mensual y alta autónoma.

## Decisión
- **Fase 1 (Piloto):** El cobro por QR al gimnasio y su conciliación son **manuales** (el fundador verifica el comprobante/transferencia y habilita o renueva el tenant).
- **Fase 2 (Producto):** La automatización del cobro por QR (pasarela local con webhook) queda marcada como `[PENDIENTE: investigar]` para Fase 2.

## Consecuencias
- **Positivas:** Cero tiempo de desarrollo ni comisiones de pasarela durante la validación y el piloto.
- **Negativas / Riesgos:** No escala a decenas de clientes sin intervención manual; exige un campo simple de estado/vigencia en la tabla `tenants` para suspender acceso si un piloto deja de pagar.

