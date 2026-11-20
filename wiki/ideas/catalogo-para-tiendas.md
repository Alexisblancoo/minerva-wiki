---
titulo: "Idea en evaluación: catálogo online con carrito para tiendas (Minerva Tiendas)"
tipo: idea
estado: en-evaluacion
fuentes: []
relacionadas:
  - "[[vision]]"
  - "[[roadmap]]"
  - "[[ADR-014-identidad-visual-afiche-de-velada]]"
  - "[[tienda-del-gimnasio]]"
  - "[[vertical-clinicas]]"
creado: 2026-11-20
actualizado: 2026-11-20
confianza: baja
---

**Por qué existe:** El fundador propuso el 2026-11-20 un segundo producto: un catálogo online para tiendas de ropa y otros rubros, con carrito, cupones, pedidos por WhatsApp y un panel del dueño.
**Para qué sirve:** Ordena la idea, su alcance mínimo y el camino para validarla sin frenar la salida a vender a los gimnasios.
**Cómo se usa:** Primero una **demo** con una tienda inventada, para mostrar. Si 3 de 5 tiendas visitadas piden presupuesto, se escribe el ADR del producto y se planifica.

## El dolor que resuelve
Una persona escribe por redes sin saber bien qué quiere. Hoy el vendedor le manda a mano fotos de 70 productos y le explica los talles uno por uno. Con el catálogo le manda **un solo enlace**: la persona ve todo con fotos, talles y precios, arma el carrito y el pedido llega listo al WhatsApp de la tienda.

## Para quién
- Tiendas de ropa, calzado y accesorios de Santa Cruz que venden por Instagram, TikTok y WhatsApp.
- Prioridad: negocios con **buena presencia en redes**, que muestran videos y mueven mucho tráfico por mensajes.
- Más adelante, otros rubros con productos (cosméticos, suplementos, celulares). Los dentistas son otro producto (agenda, no catálogo): van con [[vertical-clinicas]].

## Alcance mínimo (si se aprueba)
**Web pública de cada tienda**, con sus colores y su logo:
- Inicio con la información: quiénes son, ubicación, horarios y redes.
- Catálogo por categoría (pantalones, poleras, camisas, medias, zapatos...), con buscador y filtros por talle y color.
- Ficha de producto: fotos, precio, talles y colores con stock ("quedan 2").
- Carrito y cupón de descuento.
- **Pedido por WhatsApp:** el carrito se convierte en un mensaje armado al número de la tienda. Sin pasarela de pago en el mínimo; el cobro sigue siendo QR o efectivo, como hoy.

**Panel del dueño:**
- Productos con fotos, variantes (talle y color) y stock.
- Categorías y cupones (porcentaje o monto, vencimiento, usos).
- Pedidos que llegaron por WhatsApp: estado y descuento de stock.
- **Qué funciona y qué no:** visitas por producto, agregados al carrito, pedidos enviados, y los productos más vistos y los que nadie mira.

## Modelo de negocio (a validar)
- **Costo inicial** como presupuesto: armar la tienda, cargar el catálogo y adaptar los colores.
- **Mensualidad** por hosting, panel y soporte.
- `[PENDIENTE: investigar]` precios de la competencia en Bolivia (Tiendanube, catálogos de WhatsApp Business, agencias locales) y del estudio de referencia del fundador (Vorta Studio, sin encontrar todavía; falta su enlace).

## Decisiones técnicas propuestas
- **Producto aparte del de gimnasios**, en otro repositorio (`minerva-tiendas`) y en otro proyecto de Supabase. Reutiliza el stack y los patrones probados: Next.js, RLS por tenant, Zod y pruebas. Un error de una tienda nunca toca los datos de un gimnasio.
- **Marca madre Minerva** con la identidad de cada tienda: los colores y el logo los carga el dueño. La web pública **no** usa la estética "afiche de velada", que queda para la marca Minerva.
- Fotos en Supabase Storage, comprimidas al subirlas.

## Por qué ahora sí puede tener sentido
Con el Hito 3 terminado, lo que sigue para los gimnasios es trabajo del fundador (visitas y trámite de Meta), no de los agentes. Los agentes quedan libres para armar la demo en paralelo.

## Riesgo
Dos productos a la vez dividen la atención del fundador. **La regla:** la demo de tiendas no puede atrasar las 10 visitas a gimnasios.

## Pasos propuestos
1. Juntar 5 a 10 tiendas de referencia de Instagram y TikTok (y el enlace de Vorta Studio).
2. Proceso de diseño con la skill `impeccable` para la tienda demo y el panel.
3. Demo con una tienda de ropa inventada y unos 40 productos con fotos, talles y colores.
4. Mostrarla a 5 tiendas y medir cuántas piden presupuesto.
