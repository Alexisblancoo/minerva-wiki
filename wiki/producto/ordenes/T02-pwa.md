---
titulo: "Orden T02: Configuración PWA"
tipo: orden
tarea: T02
hito: 1
agente: Antigravity
rama: tarea/02-pwa
zona_critica: false
estado: aprobada
fuentes: []
relacionadas:
  - "[[plan-construccion]]"
  - "[[agentes]]"
  - "[[T01-scaffold]]"
  - "[[ADR-003-monolito-nextjs-typescript]]"
  - "[[seguridad]]"
creado: 2026-11-13
actualizado: 2026-11-15
confianza: alta
---

**Por qué existe:** Guarda la orden exacta entregada al ejecutor de la T02.
**Para qué sirve:** Trazabilidad: revisar la entrega contra lo que se pidió.
**Cómo se usa:** Copiar el bloque al agente asignado. Estado de la tarea en [[agentes]].

> **Versión 2 (2026-11-15).** El primer intento de Antigravity quedó bloqueado en el paso 1: su sandbox no puede escribir en `.git` (`index.lock: Permission denied`) y un gancho de seguridad frenó el reintento con bypass. No tocó ningún archivo. Esta versión le da un worktree ya preparado en `C:\Users\juice\Minerva-tareas\02-pwa` y le prohíbe escribir en git; los commits los hace el director técnico al revisar.

````
# ORDEN T02 — Configuración PWA de minerva-app

AGENTE: Antigravity (Gemini Flash). Es configuración y assets
acotados, de bajo riesgo.
RAMA: tarea/02-pwa (YA CREADA por el director técnico)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\02-pwa
(abrí ESA carpeta como espacio de trabajo, no C:\Users\juice\Minerva).
Ya está parada en tarea/02-pwa y con `npm ci` hecho.

## REGLA DE GIT PARA ESTA TAREA (tu sandbox no puede escribir en .git)
- NO ejecutes ningún comando git que escriba: nada de switch,
  checkout, pull, add, commit, stash, branch ni reset.
- Solo podés usar git para LEER: `git status`, `git diff`,
  `git diff --stat`, `git branch --show-current`.
- Dejá todos tus cambios SIN commitear en la carpeta. El director
  técnico revisa y hace los commits.
- Si un comando falla por permisos, NO reintentes con bypass del
  sandbox: anotalo en la entrega y seguí con el resto.

## Objetivo
Hacer que la app sea instalable como PWA en el celular (manifest,
iconos y service worker mínimo) SIN cachear ningún dato.

## Contexto (decisiones ya tomadas, no las cambies)
- ADR-003: Minerva es un monolito Next.js (App Router) + TypeScript
  estricto (CERO `any`) + Tailwind + shadcn/ui, mobile-first,
  instalable como PWA en recepción y dueño. Se asume conexión a
  internet en el gimnasio: el modo offline NO es parte del MVP.
- Seguridad: la recepción puede compartir dispositivo entre turnos y
  la app mostrará datos de socios y pagos de un tenant. Por eso el
  service worker NO debe cachear páginas, respuestas de API ni
  ningún dato autenticado. En esta tarea no cachea nada.
- Stack ya instalado (Next 16.4.6, React 19, Tailwind 4, Vitest 5).
  No agregues dependencias. Gestor: npm.
- next.config.ts trae `cacheComponents` y `partialPrefetching`
  (valores por defecto de la plantilla). NO los toques ni los quites.
- AGENTS.md del repo tiene las reglas generales: leelo primero.

## Archivos que podés crear o tocar
- src/app/manifest.ts (Metadata Route de Next)
- src/app/manifest.test.ts
- src/components/sw-register.tsx
- public/sw.js
- public/icons/ (PNG)
- src/app/layout.tsx: SOLO agregar metadata/viewport de PWA
  (themeColor, appleWebApp, icons) y montar <SwRegister />. No
  cambies nada más del layout.
- next.config.ts: SOLO agregar la función `headers()` para /sw.js.
  Conservá intactas las demás claves.
- README.md: agregar una sección corta "PWA".

## Archivos y acciones PROHIBIDOS
- NO tocar src/app/page.tsx, src/components/ui/*, AGENTS.md,
  package.json ni package-lock.json (cero dependencias nuevas).
- NO crear supabase/, login, rutas de API ni lógica de negocio.
- NO crear .env.local ni poner claves o tokens en ningún archivo.
- NO cachear nada en el service worker: sin `caches.*`, sin
  `cache.addAll`, sin `respondWith`.
- NO usar `any` ni `// @ts-ignore`.

## Pasos
1. Confirmá con `git branch --show-current` que estás en
   tarea/02-pwa. NO crees ni cambies ramas.
2. src/app/manifest.ts exporta `default function manifest():
   MetadataRoute.Manifest` con:
   name "Minerva", short_name "Minerva", description "Gestión para
   gimnasios", lang "es", start_url "/", scope "/", display
   "standalone", orientation "portrait", background_color y
   theme_color coherentes con el tema neutral de shadcn (usá los
   valores hex equivalentes de globals.css), e icons con:
   192x192 PNG, 512x512 PNG y 512x512 PNG con purpose "maskable".
3. Iconos placeholder en public/icons/: icon-192.png, icon-512.png,
   icon-maskable-512.png. Diseño simple: fondo sólido del
   theme_color con una "M" blanca centrada. El maskable debe dejar la
   M dentro del 80% central. Generalos con un script de UN SOLO USO
   que no modifique package.json (por ejemplo `npx --yes` con una
   herramienta de imágenes, o node con módulos nativos). NO commitees
   el script ni agregues dependencias. Commiteá solo los PNG.
4. public/sw.js mínimo: listeners `install` (llama
   `self.skipWaiting()`), `activate` (llama
   `self.clients.claim()`) y un listener `fetch` vacío que NO llama
   `respondWith` (deja pasar todo a la red). Un comentario arriba
   explicando que no cachea nada a propósito (datos de tenant y
   dispositivos compartidos).
5. src/components/sw-register.tsx: componente cliente ("use client")
   que en un useEffect registra "/sw.js" solo si
   `process.env.NODE_ENV === "production"` y el navegador soporta
   serviceWorker. Captura errores sin romper la app. Renderiza null.
6. layout.tsx: agregar `themeColor` al `viewport`, `appleWebApp`
   (capable, title "Minerva", statusBarStyle "default") e `icons`
   (apple: /icons/icon-192.png) al `metadata`, y montar <SwRegister />
   dentro de <body>. Nada más.
7. next.config.ts: agregar `async headers()` que para "/sw.js" fije
   `Content-Type: application/javascript; charset=utf-8`,
   `Cache-Control: no-cache, no-store, must-revalidate` y
   `Content-Security-Policy: default-src 'self'; script-src 'self'`.
8. src/app/manifest.test.ts (Vitest, sin dependencias nuevas):
   - name, short_name, start_url "/", display "standalone", lang "es".
   - icons incluye un 192x192, un 512x512 y uno con purpose
     "maskable"; cada src existe como archivo en public/ (usá
     node:fs).
   - public/sw.js NO contiene "caches." ni "respondWith" ni
     "addAll" (guardia contra cacheo accidental).
9. README.md: sección "PWA" de 5 líneas: qué hace, que el service
   worker solo se registra en producción y que no cachea datos.
10. NO hagas commits (ver REGLA DE GIT). NO push, NO merge a main.
    Los PNG y el resto de los archivos quedan sin commitear.

## Criterios de aceptación (corré cada uno y pegá la salida)
1. `npm run typecheck` -> sin errores.
2. `npm run lint` -> sin errores.
3. `npm run test` -> pasan todos (el smoke y los nuevos).
4. `npm run build` -> éxito, y la lista de rutas incluye
   `/manifest.webmanifest`.
5. `npm run start` en segundo plano y, con curl.exe:
   - `curl.exe -s http://localhost:3000/manifest.webmanifest` ->
     JSON con name "Minerva" y los 3 iconos.
   - `curl.exe -sI http://localhost:3000/sw.js` -> 200 con
     Content-Type javascript y Cache-Control no-cache.
   - `curl.exe -sI http://localhost:3000/icons/icon-512.png` -> 200.
   Detené el servidor al terminar.
6. `git status --short` -> solo archivos de la lista permitida
   (modificados o nuevos); package.json y package-lock.json SIN
   cambios.
7. `git branch --show-current` -> tarea/02-pwa.

## Entrega (pegame esto de vuelta)
- Salida de `git status --short` y `git diff --stat`.
- Salida literal de los comandos 1 a 4 y de los 3 curl del punto 5.
- `git diff main --stat`.
- Cómo generaste los PNG (herramienta usada) y confirmación de que
  no quedó nada en package.json.
- Qué NO pudiste hacer o qué decidiste distinto a la orden y por qué.
````
