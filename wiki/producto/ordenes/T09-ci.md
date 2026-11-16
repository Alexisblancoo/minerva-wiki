---
titulo: "Orden T09: Integración continua en GitHub Actions"
tipo: orden
tarea: T09
hito: 1
agente: OpenCode
rama: tarea/09-ci
zona_critica: false
estado: en-curso
depende_de: [T03]
fuentes: []
relacionadas:
  - "[[hito-1-tareas]]"
  - "[[agentes]]"
  - "[[ADR-003-monolito-nextjs-typescript]]"
  - "[[T03-entorno-supabase]]"
creado: 2026-11-16
actualizado: 2026-11-16
confianza: alta
---

**Por qué existe:** Guarda la orden exacta entregada al ejecutor de la T09.
**Para qué sirve:** Trazabilidad: revisar la entrega contra lo que se pidió.
**Cómo se usa:** La lanza el director técnico con `opencode run` en `C:\Users\juice\Minerva-tareas\09-ci`. Corre en paralelo con [[T04-migracion-base-rls]]: no comparten archivos. Al cerrar, `/cerrar-tarea T09`.

````
# ORDEN T09 — Integración continua en GitHub Actions

AGENTE: OpenCode. Configuración acotada, de bajo riesgo.
RAMA: tarea/09-ci (YA CREADA por el director técnico)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\09-ci
(no toques C:\Users\juice\Minerva ni otras carpetas de
C:\Users\juice\Minerva-tareas). Leé AGENTS.md primero.

## Objetivo
Que GitHub corra typecheck, lint, test y build en cada push a
cualquier rama y en cada pull request contra main, sin usar ningún
secreto.

## Contexto (decisiones ya tomadas, no las cambies)
- AGENTS.md exige que typecheck, lint y test pasen antes de entregar.
  Hoy se verifica a mano; esta tarea lo automatiza.
- `npm run build` y `npm run test` ya pasan sin .env.local (lo
  garantizó la T03). La CI NO debe necesitar secretos: no uses
  `secrets.*` ni variables de Supabase.
- Las pruebas de integración contra la base de datos (las agrega la
  T04 con `npm run test:integration`) NO corren en esta CI.
- Node local: 24.x. Gestor: npm, con package-lock.json.
- Repo privado en GitHub: Alexisblancoo/minerva-app.

## Archivos que podés crear o tocar
- .github/workflows/ci.yml
- .nvmrc
- src/lib/ci.test.ts
- README.md: SOLO agregar una sección corta "Integración continua"
  al final.

## Archivos y acciones PROHIBIDOS
- NO tocar package.json, package-lock.json, código de src/ (salvo
  src/lib/ci.test.ts), AGENTS.md ni configuración de lint/test/TS.
- NO agregar dependencias. NO usar `any`.
- NO hacer push, ni merge, ni crear pull requests. El director
  técnico sube la rama para probar la CI en GitHub.

## Pasos
1. Confirmá con `git branch --show-current` que estás en
   tarea/09-ci. Si no existe node_modules, corré `npm ci`.
2. Averiguá la versión mayor vigente de las acciones oficiales
   `actions/checkout` y `actions/setup-node` consultando
   `https://api.github.com/repos/actions/checkout/releases/latest` y
   `https://api.github.com/repos/actions/setup-node/releases/latest`
   (curl.exe). Usá esa versión mayor (ej. `@v5`). No inventes
   versiones de memoria.
3. .nvmrc con la versión mayor de Node: `24`.
4. .github/workflows/ci.yml:
   - name: CI
   - on: push (todas las ramas) y pull_request hacia main.
   - permissions: contents: read
   - concurrency: grupo por workflow y ref, cancel-in-progress: true.
   - Un job `verificar` en ubuntu-latest con timeout-minutes: 15:
     checkout; setup-node con `node-version-file: .nvmrc` y
     `cache: npm`; `npm ci`; `npm run typecheck`; `npm run lint`;
     `npm run test`; `npm run build`. Cada comando en su propio paso
     con un `name` en español.
   - Sin `secrets.*`, sin `env:` con claves, sin `continue-on-error`.
5. src/lib/ci.test.ts (Vitest, node:fs, sin dependencias):
   - El archivo .github/workflows/ci.yml existe.
   - Contiene `npm ci`, `npm run typecheck`, `npm run lint`,
     `npm run test` y `npm run build`.
   - NO contiene `secrets.` ni `continue-on-error`.
   - Contiene `contents: read`.
6. README.md: sección "Integración continua" de 4 líneas como
   máximo: qué corre, cuándo, y que no usa secretos.
7. Commits chicos en español e imperativo en tarea/09-ci.

## Criterios de aceptación (corré cada uno y pegá la salida)
1. `npm run typecheck` -> sin errores.
2. `npm run lint` -> sin errores.
3. `npm run test` -> pasan todos (incluido ci.test.ts).
4. `npm run build` -> éxito.
5. `git diff main --stat` -> solo los 4 archivos permitidos.
6. `git status` limpio y `git branch --show-current` -> tarea/09-ci.

## Entrega (pegame esto de vuelta)
- `git log --oneline main..HEAD`.
- Salida literal de los criterios 1 a 5.
- Versiones de las acciones que usaste y la URL de donde las sacaste.
- Qué NO pudiste hacer o qué decidiste distinto a la orden y por qué.
````
