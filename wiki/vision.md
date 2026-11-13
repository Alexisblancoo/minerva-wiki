---
titulo: "Visión de Minerva"
tipo: vision
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[supuestos]]"
  - "[[2026-11-13-plan-fundacional]]"
  - "[[ADR-001-whatsapp-numero-central-y-tope]]"
  - "[[ADR-002-alcance-mvp-planes-roles-y-pagos]]"
  - "[[tablero-seguir-parar]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: media
---

**Por qué existe:** Sintetiza el propósito, el problema que ataca Minerva, cómo se ejecutará por fases y su estado actual.
**Para qué sirve:** Mantener alineadas todas las decisiones de producto, validación y arquitectura con el objetivo central del negocio.
**Cómo se usa:** Leer al inicio de cada etapa o antes de agregar funcionalidades para comprobar si aportan a cobrar mensualidades con mínima complejidad.

## Por qué existe Minerva
En Santa Cruz de la Sierra, Bolivia, los gimnasios chicos y medianos, boxes de crossfit, estudios de pilates y academias (baile, artes marciales) viven de la mensualidad, pero muchos la controlarían con cuaderno, Excel o memoria `[SUPUESTO]` (`raw/fundacion/2026-11-13-plan-fundacional.md`). Eso provocaría socios vencidos que siguen entrando, cobros olvidados y falta de visibilidad sobre cuánto se les debe `[SUPUESTO]` (`raw/fundacion/2026-11-13-plan-fundacional.md`).

Se eligió este rubro porque (`raw/fundacion/2026-11-13-plan-fundacional.md`):
- El sistema toca directamente el ingreso de dinero del negocio.
- El dueño es quien paga y quien usa el sistema (ciclo de decisión corto).
- El MVP no exige facturación SIAT, inventario ni datos clínicos.

## Para qué sirve (Propuesta de valor)
No vendemos "software para gimnasios"; **vendemos mensualidades cobradas** (`raw/fundacion/2026-11-13-plan-fundacional.md`).
- El dueño sabe en 10 segundos quién debe.
- El sistema avisa automáticamente por WhatsApp antes de cada vencimiento.

## Cómo lo haremos
Principio rector: **velocidad primero**, menos piezas, menos código y menor costo fijo posible, operando como monolito de un solo lenguaje y un solo deploy (`raw/fundacion/2026-11-13-plan-fundacional.md`).

Definiciones operativas del MVP (ver [[ADR-001-whatsapp-numero-central-y-tope]] y [[ADR-002-alcance-mvp-planes-roles-y-pagos]]):
- **WhatsApp:** Número central de Minerva en el MVP (número propio en Fase 2), con tope de avisos por socio al mes absorbido en el abono (`[PENDIENTE: investigar]` tarifa Meta Bolivia).
- **Alcance simplificado:** Solo planes por fecha (sin paquetes por clases salvo que >= 3 de 10 visitas los pidan) y pagos de período completo sin parciales (guardando `monto`).
- **Roles:** `dueno` y `recepcion` (recepción registra ingresos/pagos sin ver ingresos totales del mes).
- **Operación:** Fechas en UTC con vencimientos en `America/La_Paz`; cobro por QR con conciliación manual en Fase 1; decisión de hosting comercial pendiente antes del primer piloto pagado.

```mermaid
flowchart LR
    F0["Fase 0: Validación (sin código)<br/>Meta: 10 visitas -> >= 3 preventas/pilotos"] -->|"Cumple >= 3"| F1["Fase 1: Piloto<br/>Meta: 1-3 negocios pagando<br/>4 semanas de uso autónomo"]
    F0 -->|"No cumple"| RP["Replantear nicho o dolor"]
    F1 -->|"4 semanas estables"| F2["Fase 2: Producto<br/>Múltiples clientes, cobro mensual<br/>y alta autónoma"]
```

## Estado actual
- **Fase actual:** Fase 0 — Validación (sin código de producto; solo se permite una demo desechable de 3 pantallas en máximo 3 días según [[ADR-010-demo-desechable-fase-0]], sin cambiar el criterio de salida).
- **Visitas realizadas:** 0 / 10.
- **Pilotos o preventas cerradas:** 0 / 3.
- **Siguiente paso inmediato:** Ejecutar las 10 visitas de validación en calle usando [[guion-visita]] y registrar resultados en [[tablero-seguir-parar]].

