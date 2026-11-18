---
titulo: "Tareas del Hito 3: puerta y panel del dueño"
tipo: producto
fuentes: []
relacionadas:
  - "[[plan-construccion]]"
  - "[[hito-2-tareas]]"
  - "[[agentes]]"
  - "[[T17-datos-puerta-y-panel]]"
  - "[[T18-pantalla-puerta]]"
  - "[[T19-panel-dueno]]"
  - "[[guion-visita]]"
creado: 2026-11-18
actualizado: 2026-11-18
confianza: media
---

**Por qué existe:** El Hito 3 de [[plan-construccion]] dividido en tareas. Es el último antes de salir a las 10 visitas.
**Para qué sirve:** Saber qué se lanza ahora y qué espera a qué.
**Cómo se usa:** En serie, igual que el Hito 2. La orden siguiente pasa a `lista` cuando la anterior está en `main`.

## Fecha límite
**2026-12-04** (límite duro de [[ADR-011-construccion-mvp-antes-visitas]]). Meta: integrado el **2026-11-22**, para dejar margen a la verificación y a ensayar la demo.

## Tareas

| Tarea | Qué entrega | Agente | Zona crítica | Depende de | Orden |
| --- | --- | --- | --- | --- | --- |
| T17 | Búsqueda sin acentos, `GET /api/socios/buscar`, `resumen_panel` (solo dueño) y listas de vencidos y por vencer | Codex | sí | T16 | [[T17-datos-puerta-y-panel]] |
| T18 | Pantalla de la puerta `/hoy`: busca mientras se escribe y muestra el estado | Antigravity | no | T17 | [[T18-pantalla-puerta]] |
| T19 | Panel del dueño `/panel`: ingresos del mes, quién debe y quién vence esta semana | Antigravity | no | T18 | [[T19-panel-dueno]] |

```mermaid
flowchart LR
    T17["T17 Datos<br/>Codex"] --> T18["T18 Puerta<br/>Antigravity"] --> T19["T19 Panel<br/>Antigravity"] --> V["Verificación<br/>y visitas"]
```

## Verificación del Hito 3 (al cerrar la T19)
- En el celular (PWA), buscar un socio y ver su estado en menos de 10 segundos.
- El dueño ve los totales del mes, los vencidos y los próximos a vencer.
- Recepción no ve el panel: la pantalla la redirige y `resumen_panel` le responde `permiso`.
- Ensayo completo de la demo con `npm run admin:demo -- --reset`.
