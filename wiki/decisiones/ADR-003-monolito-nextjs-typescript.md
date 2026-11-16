---
titulo: "ADR-003: Monolito Next.js + TypeScript estricto + Tailwind/shadcn (PWA)"
tipo: decision
estado: aceptada
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision-general]]"
  - "[[rutas-servidor]]"
  - "[[ADR-004-datos-supabase-rls-y-zod]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

**Por qué existe:** Registra la elección del framework web, lenguaje y capa de interfaz para maximizar velocidad de desarrollo en solitario.
**Para qué sirve:** Mantener un solo repositorio, un solo lenguaje y un solo despliegue para frontend y backend.
**Cómo se usa:** Guía base para el repositorio de código en Fase 1 y para [[vision-general]] y [[rutas-servidor]].

## Contexto
El fundador trabaja solo, sin capital y con prioridad número uno en velocidad (`raw/fundacion/2026-11-13-plan-fundacional.md`). Se necesita una interfaz pensada primero para celular (instalable como PWA en recepción/dueño) y endpoints de servidor para webhooks de WhatsApp y tareas programadas.

## Opciones consideradas
1. **React + .NET por separado (descartada):** Dos lenguajes, dos repositorios/despliegues, mayor costo cognitivo y operativo.
2. **Monolito Next.js App Router + TypeScript estricto + Tailwind CSS + shadcn/ui como PWA (elegida):** Frontend y rutas de servidor en un solo proyecto TypeScript.

## Decisión
- **Lenguaje:** TypeScript en modo estricto (`cero any`).
- **App:** Next.js (última versión estable, App Router) sirviendo UI y Route Handlers.
- **UI:** Tailwind CSS + shadcn/ui, diseño mobile-first instalable como PWA.

## Consecuencias
- **Positivas:** Un solo deploy, tipado compartido de punta a punta y cero necesidad de mantener una app móvil nativa en el MVP.
- **Negativas / Riesgos:** Las capacidades offline de una PWA quedan limitadas si no se diseñan explícitamente (por ahora se asume conexión en el gimnasio).

