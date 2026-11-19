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

## Velocidad y hosting antes de las visitas (2026-11-19)
Con el servidor en la PC del fundador, cada pedido con sesión tarda unos 0,6 s, porque cada consulta a Supabase (São Paulo) tarda unos 0,4 s desde Santa Cruz. Para las visitas hay dos caminos:
1. **Publicar la app** en un hosting de la región de São Paulo, cerca de la base. Las consultas bajan a milisegundos y la demo se abre desde cualquier celular sin la PC. Exige cerrar [[ADR-009-hosting-y-regla-comercial]].
2. **Validar la sesión localmente con `getClaims()`** en vez de `getUser()`, si el proyecto usa claves de firma asimétricas. Ahorra una o dos idas y vueltas por pedido. Es zona crítica (login) y lleva pruebas.

Recomendación: el camino 1 antes de la primera visita. El 2 es una mejora posterior.

## Cierre del Hito 3 (2026-11-19)
**Terminado el 2026-11-19**, 15 días antes del límite. T17 (`865c846`), T18 (`0b9e764`) y T19 (`ba34585`) están en `main`.
- **Búsqueda en la puerta:** escribiendo 2 letras aparece el estado. Responde en unos 0,6 s con el servidor en la PC; con hosting en São Paulo se espera bastante menos.
- **Dueño:** ve los ingresos del mes en La Paz, quién debe y quién vence esta semana.
- **Recepción** no recibe el panel y `resumen_panel` le responde `permiso`.

Antes de la primera visita falta: publicar la app ([[ADR-009-hosting-y-regla-comercial]]), ensayar la demo en el celular con `npm run admin:demo -- --reset` y repasar [[guion-visita]].
