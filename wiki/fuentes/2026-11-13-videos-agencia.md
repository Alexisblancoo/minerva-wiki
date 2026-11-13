---
titulo: "Fuente: 4 guiones de video de una agencia de sistemas a medida"
tipo: fuente
fuentes:
  - raw/competencia/2026-11-13-videos-agencia-sistemas-a-medida.md
relacionadas:
  - "[[competidor-agencia-sistemas-a-medida]]"
  - "[[supuestos]]"
  - "[[ADR-008-cobro-qr-conciliacion-manual]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: baja
---

**Por qué existe:** Resume los 4 guiones de video de una agencia boliviana que vende "sistemas personalizados" (autor y canal no identificados).
**Para qué sirve:** Extraer qué promete la competencia y qué ideas o riesgos aplican a Minerva, sin tratarlo como evidencia de demanda.
**Cómo se usa:** Leer junto a [[competidor-agencia-sistemas-a-medida]]. Fuente cruda en `raw/competencia/2026-11-13-videos-agencia-sistemas-a-medida.md`.

## Resumen por video
| Video | Rubro | Promesa | Piezas que menciona |
| --- | --- | --- | --- |
| 1 | Billar | Que la caja cierre sola: pedidos cargados a la cuenta de cada mesa, pago por QR | Cuenta por mesa, división de cuenta con QR por persona, pago mixto QR más efectivo, reserva por WhatsApp o web, panel de mesas, ventas y caja |
| 2 | Importadora (cliente "OneShop") | Cotizar sin Excel | Foto del producto, IA que sugiere código arancelario, cálculo de flete, impuestos y dólar paralelo, proforma por WhatsApp, carga de contenedor por CBM |
| 3 | Restaurante | Eliminar la fila | Pedido y pago por QR desde la mesa o web, pedido directo a cocina, para llevar o en local |
| 4 | Ventas por WhatsApp | Agente de ventas 24/7 | Consulta de inventario, envío de QR, revisión de la cuenta para confirmar el pago, registro en "entregables" |

## Hallazgos clave
1. **Es una agencia, no un producto.** Vende el mismo patrón a medida en rubros distintos. Cierran siempre con el mismo contacto de WhatsApp.
2. **El patrón común** es cobro por QR, WhatsApp como canal y un panel para el dueño.
3. **Brecha, no contradicción, con [[ADR-008-cobro-qr-conciliacion-manual]].** Ese ADR trata el cobro de Minerva a los gimnasios. Los videos tratan el cobro del negocio a sus clientes. En el MVP, `pagos` se registra a mano ([[plan-construccion]]); la wiki no tiene decisión sobre verificar pagos QR de socios. Los videos prometen "pagado al instante" y "el sistema valida el pago" sin explicar cómo. `[PENDIENTE: investigar]` cómo se verifica un QR bancario en Bolivia.
4. **Cifras sin respaldo.** "8 de cada 10 prefieren otro restaurante si hay fila" es una afirmación de marketing sin fuente. `[PENDIENTE: investigar]`; no se usa como dato.
5. **No hay evidencia sobre gimnasios.** Ninguno de los 4 videos habla de mensualidades ni de gimnasios. No valida ni refuta `S-01` a `S-09`.
6. **Precio y alcance real** de lo que entregan: `[PENDIENTE: investigar]`. Los guiones no los dan.

## Supuestos tocados
- Nuevos: `S-10` (verificación de pagos QR) y `S-11` (plataforma con varios verticales), ambos `ABIERTO`.
- `S-01` a `S-09`: sin cambios.
