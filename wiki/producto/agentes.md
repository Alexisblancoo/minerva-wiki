---
titulo: "Registro de agentes ejecutores"
tipo: producto
fuentes: []
relacionadas:
  - "[[plan-construccion]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: baja
---

**Por qué existe:** Llevar el historial de cada agente ejecutor para asignar mejor las tareas.
**Para qué sirve:** Decidir qué agente recibe qué tipo de tarea según resultados reales, no hipótesis.
**Cómo se usa:** Se actualiza al cerrar cada tarea (APROBADO o DEVUELTO). Cada tarea cerrada también va a [[log]].

| Agente | Asignadas | Aprobadas a la primera | Devueltas | Sirve para |
| --- | --- | --- | --- | --- |
| OpenCode (DeepSeek V4.1 Flash) | 1 | 1 | 0 | Boilerplate y configuración: T01 entregó bien, explicó cada desvío y no salió del alcance (13 min) |
| Hermes Agent | 0 | 0 | 0 | [HIPÓTESIS] pruebas independientes |
| Antigravity (Gemini) | 0 | 0 | 0 | [HIPÓTESIS] UI y configuración PWA |
| Codex (GPT Luna) | 0 | 0 | 0 | [HIPÓTESIS] SQL, RLS, autenticación |
| Mistral Vibe | 0 | 0 | 0 | sin asignar |
| Pi | 0 | 0 | 0 | sin asignar |

## Tareas
La lista completa y las olas están en [[hito-1-tareas]]. El estado de cada orden se ve en vivo acá:

![[ordenes.base#Por agente]]

## Cómo trabaja cada agente (carpetas)
- Cada tarea en paralelo tiene su propia carpeta (worktree de git) en `C:\Users\juice\Minerva-tareas\NN-nombre`, ya parada en su rama y con `npm ci` hecho. `C:\Users\juice\Minerva` queda para una sola tarea a la vez.
- **Antigravity no puede escribir en `.git`** (sandbox, 2026-11-15, intento 1 de T02): sus órdenes le prohíben comandos git que escriban y el director técnico hace los commits.

## Notas de revisión
- **T01:** el diff coincide con la orden y corrí typecheck, lint, test y build por mi cuenta: pasan. `cn` y `@tailwindcss/turbopack` los revisé en npm y son legítimos (el primero lo mantiene el autor de shadcn). `next.config.ts` con `cacheComponents` y `partialPrefetching` es el valor por defecto de la plantilla de Next 16.4.6, comprobado generando una plantilla limpia; no lo agregó el agente.
- **Pendientes que salen de T01:** (1) 7 vulnerabilidades moderadas en `npm audit`, tarea aparte; (2) decidir antes de T07 si se mantiene `cacheComponents`, porque exige envolver en Suspense las páginas que leen cookies de sesión.
