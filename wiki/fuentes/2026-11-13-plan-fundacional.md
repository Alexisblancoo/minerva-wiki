---
titulo: "Fuente: Plan fundacional de Minerva"
tipo: fuente
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision]]"
  - "[[supuestos]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

**Por qué existe:** Resume el documento fundacional con el que nace Minerva para no tener que releer la fuente cruda completa en cada consulta.
**Para qué sirve:** Trazar cada decisión inicial, alcance y supuesto de partida hacia su archivo original en `raw/`.
**Cómo se usa:** Consultar cuando se necesite verificar qué estaba definido desde el día 1 y qué surgió después en entrevistas o decisiones.

## Resumen ejecutivo
Fuente original redactada por el fundador en Santa Cruz de la Sierra, Bolivia (`raw/fundacion/2026-11-13-plan-fundacional.md`). Define a Minerva como un SaaS B2B enfocado en el cobro de mensualidades y control de vencimientos para gimnasios chicos/medianos, boxes de crossfit, estudios de pilates y academias.

## Puntos clave extraídos
- **Contexto del fundador:** Desarrollador junior, trabajo en solitario, cero contactos en el rubro, sin capital externo (financiamiento vía preventas o piloto pagado), prioridad absoluta en velocidad y bajo costo fijo (`raw/fundacion/2026-11-13-plan-fundacional.md`).
- **Propuesta de valor:** No vender "software para gimnasios", sino "mensualidades cobradas": saber en 10 segundos quién debe y avisar automáticamente antes de cada vencimiento (`raw/fundacion/2026-11-13-plan-fundacional.md`).
- **Fases:**
  - Fase 0 (Validación, sin código): visitar 10 negocios; criterio de salida >= 3 aceptan pagar piloto o preventa.
  - Fase 1 (Piloto): MVP en 1 a 3 negocios pagando; salida = 4 semanas de uso continuo sin intervención constante.
  - Fase 2 (Producto): múltiples clientes, cobro mensual y alta autónoma.
- **Alcance MVP:** Socios, planes (mensual, trimestral, por clases), registro de pagos con vencimiento calculado, control de ingreso, aviso automático por WhatsApp y panel del dueño. Excluye SIAT, rutinas, app nativa, pagos online integrados, venta de productos y hardware (`raw/fundacion/2026-11-13-plan-fundacional.md`).
- **Stack predefinido:** Monolito TypeScript estricto + Next.js (App Router) + Tailwind CSS + shadcn/ui (PWA) + Supabase (PostgreSQL + Auth + RLS con `tenant_id`) + Zod + WhatsApp Cloud API oficial de Meta + Vercel. Cobro en bolivianos por QR (`raw/fundacion/2026-11-13-plan-fundacional.md`).

## Puntos abiertos o tensiones detectadas
- El precio en bolivianos está `[PENDIENTE: investigar]` (validar en Fase 0).
- La elección entre `pg_cron` de Supabase o cron del hosting queda abierta para un ADR.
- Existen tensiones operativas a resolver antes de armar la arquitectura: número remitente y costo de plantillas en WhatsApp Cloud API, si los planes por clases requieren descuento de asistencia en el MVP, acceso de recepción vs. dueño, y manejo de pagos parciales. Ver [[supuestos]] y [[vision]].

