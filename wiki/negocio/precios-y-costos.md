---
titulo: "Precios y costos de Minerva (modelo de Fase 0 y Fase 1)"
tipo: producto
fuentes: []
relacionadas:
  - "[[ADR-013-precio-del-piloto]]"
  - "[[ADR-001-whatsapp-numero-central-y-tope]]"
  - "[[ADR-008-cobro-qr-conciliacion-manual]]"
  - "[[ADR-009-hosting-y-regla-comercial]]"
  - "[[supuestos]]"
  - "[[roadmap]]"
creado: 2026-11-15
actualizado: 2026-11-15
confianza: baja
---

**Por qué existe:** El guion de visita necesitaba un precio y no había ninguna cuenta de costos escrita.
**Para qué sirve:** Mostrar de dónde sale el precio del piloto y a partir de cuántos gimnasios Minerva deja de perder plata.
**Cómo se usa:** Rehacer la cuenta cuando se confirme la tarifa oficial de Meta, el tipo de cambio real del fundador o cambie el plan de hosting. Todas las cifras de costo son de búsquedas web del 2026-11-15, no de facturas.

## Costos (en dólares)

| Costo | Monto | Tipo | Estado de la cifra |
| --- | --- | --- | --- |
| Supabase Pro (respaldos, exigido desde el primer cliente que paga) | 25 USD/mes | Fijo | Coinciden varias fuentes; unas dicen "por organización" y otras "por proyecto". `[PENDIENTE: investigar]` en supabase.com/pricing |
| Hosting comercial (Vercel Pro u otro, [[ADR-009-hosting-y-regla-comercial]]) | 20 USD/mes | Fijo | `[SUPUESTO]` del mantenedor; no lo confirmé en la búsqueda. El ADR de hosting sigue pendiente |
| WhatsApp, plantilla de utilidad a Bolivia | 0,0113 USD por mensaje | Variable | De sitios de terceros (Bolivia figura en "Resto de Latinoamérica"). **Sin confirmar en la tarifa oficial de Meta** |
| Dominio | ~1 USD/mes | Fijo | `[SUPUESTO]` |

**Costo fijo total:** ~46 USD/mes.

## Tope de avisos usado en la cuenta
`[SUPUESTO]` 2 avisos por socio por mes (uno "por vencer" y uno "venció hoy", los dos tipos de [[modelo-datos]]). Con 200 socios: 400 mensajes = 4,52 USD/mes por gimnasio.

## Tipo de cambio: el dato que más mueve la cuenta
Los costos se pagan en dólares con tarjeta y el ingreso entra en bolivianos. **Dato del fundador (2026-11-15): el dólar le sale a 11,71 Bs.** La columna principal usa ese valor; las otras dos quedan como referencia si el dólar baja o sube.

| Concepto | A 7 Bs/USD | **A 11,71 Bs/USD (hoy)** | A 15 Bs/USD |
| --- | --- | --- | --- |
| Costo fijo mensual | 322 Bs | **539 Bs** | 690 Bs |
| WhatsApp por gimnasio de 200 socios | 32 Bs | **53 Bs** | 68 Bs |
| Margen por gimnasio a 250 Bs/mes | 218 Bs | **197 Bs** | 182 Bs |
| Gimnasios para cubrir el costo fijo | 2 | **3** | 4 |
| Resultado con 3 pilotos | +332 Bs/mes | **+52 Bs/mes** | −144 Bs/mes |

**Lectura:** con el dólar de hoy, 3 pilotos a 250 Bs dejan a Minerva apenas por encima de cero (+52 Bs/mes). Cada gimnasio extra suma unos 197 Bs. El trabajo del fundador no está contado. Si el dólar pasa de ~12,3 Bs, 3 pilotos ya no cubren el costo fijo.

**Mientras no haya cliente que pague, el costo es 0:** el proyecto de desarrollo `minerva-dev` está en el plan gratis de Supabase y el hosting de desarrollo en Vercel gratis ([[ADR-009-hosting-y-regla-comercial]]).

## Referencias de mercado
- No encontré precios en bolivianos de sistemas para gimnasios en Bolivia. `[PENDIENTE: investigar]` en las visitas (pregunta 3 de [[guion-visita]]: "¿paga hoy por alguno, y cuánto?").
- Sistemas europeos para gimnasios publican precios desde 34 a 52 EUR/mes. Sirve solo como techo de referencia: otro mercado y otra moneda.

## Precio vigente
Ver [[ADR-013-precio-del-piloto]]: **250 Bs/mes** hasta 200 socios activos; **350 Bs/mes** hasta 500.

## Fuentes consultadas (web, 2026-11-15)
- Tarifa de WhatsApp: https://developers.facebook.com/docs/whatsapp/pricing (oficial, no leí la cifra de Bolivia ahí), https://docs.sent.dm/docs/guides/whatsapp-pricing, https://whautomate.com/whatsapp-business-api-pricing, https://agentdeals.dev/whatsapp-business-api-pricing-2026
- Supabase: https://makerkit.dev/blog/saas/supabase-pricing, https://schematichq.com/blog/supabase-pricing
- Sistemas para gimnasios: https://www.softwaredoit.es/software-centros-deportivos/software-gimnasios.html
