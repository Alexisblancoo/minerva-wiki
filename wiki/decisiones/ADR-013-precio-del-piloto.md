---
titulo: "ADR-013: Precio del piloto (250 Bs/mes)"
tipo: decision
estado: aceptada
fuentes: []
relacionadas:
  - "[[precios-y-costos]]"
  - "[[guion-visita]]"
  - "[[supuestos]]"
  - "[[tablero-seguir-parar]]"
  - "[[ADR-001-whatsapp-numero-central-y-tope]]"
  - "[[ADR-008-cobro-qr-conciliacion-manual]]"
creado: 2026-11-15
actualizado: 2026-11-15
confianza: baja
---

**Por qué existe:** [[guion-visita]] decía `[PRECIO]` y sin un número no se puede pedir una seña.
**Para qué sirve:** Fijar el precio que se dice en las 10 visitas de Fase 0, igual en todas, para que las reacciones sean comparables.
**Cómo se usa:** Decir el precio textual y anotar la reacción. No se cambia entre visitas; se revisa recién con las 10 reacciones en la mano.

## Contexto
El fundador delegó la definición del precio al mantenedor el 2026-11-15. No hay ninguna entrevista ni precio de competidor local. La cuenta de costos está en [[precios-y-costos]] y se apoya en cifras web sin confirmar y en un tipo de cambio que no conocemos.

## Opciones consideradas
1. **150 Bs/mes:** fácil de aceptar, pero con el dólar caro hacen falta 9 gimnasios para cubrir el costo fijo y 3 pilotos dan pérdida segura.
2. **250 Bs/mes:** cubre costos con 2 a 4 gimnasios según el tipo de cambio.
3. **400 Bs/mes:** mejor margen, pero se acerca a los precios publicados de sistemas europeos completos y Minerva es un MVP sin trayectoria.
4. **Cobro por socio:** más justo, pero obliga a explicar una fórmula en la puerta y el dueño no sabe cuánto va a pagar.

## Decisión
1. **Piloto: 250 Bs por mes**, hasta 200 socios activos, con los avisos de WhatsApp incluidos dentro del tope ([[ADR-001-whatsapp-numero-central-y-tope]]).
2. **De 201 a 500 socios activos: 350 Bs por mes.** Más de 500 se conversa caso por caso.
3. **Seña = el primer mes (250 Bs) por QR**, reembolsable si a los 30 días el sistema no está funcionando en su negocio.
4. **Precio de fundador:** los pilotos de Fase 0 mantienen su precio 12 meses.
5. En la visita se dice un solo número: "El piloto cuesta 250 bolivianos al mes". No se ofrece descuento en el momento.

## Consecuencias
- **Positivas:** Un número redondo, fácil de decir y de pagar por QR. Con 3 pilotos Minerva queda cerca de cubrir sus costos.
- **Aprobado por el fundador el 2026-11-15**, con el dólar a 11,71 Bs: 3 pilotos dejan +52 Bs/mes y se cubre el costo fijo desde el tercer gimnasio ([[precios-y-costos]]).
- **Negativas (lo que sacrificamos):** Margen muy fino con 3 pilotos; si el dólar pasa de ~12,3 Bs, 3 pilotos ya no cubren el costo fijo. El precio no distingue un gimnasio de 40 socios de uno de 200.

## Supuestos de los que depende
- **`S-09`:** que 250 Bs sea aceptable para el dueño. Se valida con las reacciones textuales de las 10 visitas. Si 5 o más lo rechazan por caro sin discutir el valor, se revisa.
- **`S-08`:** tarifa de Meta de 0,0113 USD por aviso y tope de 2 avisos por socio al mes. Si la tarifa oficial es mayor, sube el costo variable.
- Tipo de cambio: 11,71 Bs por dólar (dato del fundador, 2026-11-15). Plan de hosting comercial sigue pendiente en [[precios-y-costos]].
