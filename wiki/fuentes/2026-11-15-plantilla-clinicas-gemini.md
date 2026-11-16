---
titulo: "Fuente: plantilla de agendamiento médico generada por Gemini"
tipo: fuente
fuentes:
  - raw/verticales/2026-11-15-plantilla-clinicas-gemini.md
relacionadas:
  - "[[vertical-clinicas]]"
  - "[[guion-visita-clinicas]]"
  - "[[supuestos]]"
  - "[[ADR-005-whatsapp-cloud-api-oficial]]"
creado: 2026-11-15
actualizado: 2026-11-15
confianza: baja
---

**Por qué existe:** Resume la plantilla de "SaaS de agendamiento médico" que el fundador recibió de Gemini.
**Para qué sirve:** Dejar claro qué se tomó, qué se descartó y por qué, sin confundirla con evidencia de mercado.
**Cómo se usa:** Leer antes de tocar [[vertical-clinicas]]. No citar como prueba de demanda.

## Qué es
- Una plantilla genérica escrita por una IA: reglas de documentación, 3 plantillas YAML y un guion de 4 preguntas para clínicas dentales y de estética.
- **No contiene ninguna entrevista, cifra ni competidor real.** Todo lo que afirma sobre clínicas es `[SUPUESTO]`.

## Qué se tomó
| Idea | Dónde quedó |
| --- | --- |
| Propiedades YAML tipadas para filtrar con Obsidian Bases | `visitas.base`, `decisiones.base`, `ordenes.base` y las plantillas de `plantillas/` |
| Grabar audio y pasar la transcripción al agente | Operación `ENTREVISTA` en `CLAUDE.md` |
| Sección "Trade-offs" en los ADR | `plantillas/adr.md` ("lo que sacrificamos") |
| Etiquetar lo fuera de alcance en vez de discutirlo | Propiedad `pide_fuera_de_alcance` en cada negocio visitado |
| Hipótesis de un vertical de clínicas | [[vertical-clinicas]], supuestos `S-13` a `S-15` |

## Qué se descartó y por qué
- **Estructura plana `/docs` de 4 carpetas:** pierde la separación `raw/` (intocable) y `wiki/`, la cita de fuentes y el registro de supuestos.
- **Wikilinks a todo aunque no exista la página:** genera enlaces rotos que la operación `REVISAR` tendría que perseguir.
- **Evolution API como proveedor:** es una API no oficial de WhatsApp, prohibida por [[ADR-005-whatsapp-cloud-api-oficial]].
- **Guion de 4 preguntas tal cual:** sugiere la respuesta y pregunta precio en hipotético. Reescrito en [[guion-visita-clinicas]].
- **Presentarse como estudiante y dejar el teléfono grabando en el mostrador:** se graba solo con permiso explícito, o se dicta una nota de voz propia al salir.
- **Precio en dólares:** Minerva cobra en bolivianos ([[ADR-008-cobro-qr-conciliacion-manual]]).
