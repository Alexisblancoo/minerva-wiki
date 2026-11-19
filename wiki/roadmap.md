---
titulo: "Roadmap de Minerva"
tipo: producto
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision]]"
  - "[[plan-construccion]]"
  - "[[tablero-seguir-parar]]"
  - "[[ADR-008-cobro-qr-conciliacion-manual]]"
  - "[[ADR-009-hosting-y-regla-comercial]]"
  - "[[ADR-011-construccion-mvp-antes-visitas]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: media
---

**Por qué existe:** Ordena las fases de Minerva, sus criterios de salida y los bloqueos pendientes en una sola hoja de ruta.
**Para qué sirve:** Saber en qué etapa estamos, qué debe ocurrir para avanzar de fase y qué pendientes críticos siguen abiertos.
**Cómo se usa:** Revisar al cerrar cada hito de [[plan-construccion]] o después de cada tanda de entrevistas en [[tablero-seguir-parar]].

## Fases y criterios de salida

| Fase | Objetivo | Criterio de salida | Estado actual |
| --- | --- | --- | --- |
| **Fase 0: Validación + Hitos 1–3** | Construir Hitos 1–3 del MVP en `minerva-app` (máx. 3 semanas) y visitar 10 negocios mostrando el sistema real ([[ADR-011-construccion-mvp-antes-visitas]]). | Al menos **3 de 10** negocios cierran piloto (seña QR o confirmación escrita por WhatsApp). Si no se cumple, se replantea el nicho. | EN CURSO: **Hitos 1, 2 y 3 terminados (2026-11-17, 18 y 19)**; falta publicar la app y salir a las visitas; 0/10 visitas, 0/3 pilotos |
| **Fase 1: Piloto (Hito 4 + uso real)** | Completar Hito 4 (WhatsApp + cron diario) y operar con 1 a 3 negocios pagando por QR (conciliación manual, [[ADR-008-cobro-qr-conciliacion-manual]]). | Los negocios usan el sistema **4 semanas seguidas** sin intervención constante del fundador (`raw/fundacion/2026-11-13-plan-fundacional.md`). | PENDIENTE |
| **Fase 2: Producto** | Escalar a múltiples clientes, cobro mensual automatizado, número propio de WhatsApp por gimnasio y alta autónoma. | Alta y cobro recurrente sin intervención manual del fundador. | PENDIENTE |

## Pendientes críticos antes de cobrar el primer piloto (Fase 1)
1. **Límite de 3 semanas (Hito 3), vence el 2026-12-04:** Si Hito 3 no está listo ese día, parar y revisar alcance ([[ADR-011-construccion-mvp-antes-visitas]]).
2. **Hosting comercial (`ADR-009`):** Decidir en un ADR dedicado entre Vercel Pro o alternativa con plan gratuito comercial y sumar costo fijo a `negocio/` ([[ADR-009-hosting-y-regla-comercial]]).
3. **Plan pago de Supabase:** Activar plan con backups desde el primer cliente que paga (`raw/fundacion/2026-11-13-plan-fundacional.md`).
4. **Tarifa Meta Bolivia y tope de avisos:** precio del piloto fijado en 250 Bs/mes ([[ADR-013-precio-del-piloto]]) con una tarifa de 0,0113 USD por aviso tomada de terceros. `[PENDIENTE: investigar]` confirmar la tarifa oficial y el tipo de cambio real en [[precios-y-costos]] ([[ADR-001-whatsapp-numero-central-y-tope]]).
5. **Revisión de alcance tras Fase 0:** Si >= 3 de 10 negocios piden paquetes por clases, reabrir [[ADR-002-alcance-mvp-planes-roles-y-pagos]] antes de pasar a Fase 1.

