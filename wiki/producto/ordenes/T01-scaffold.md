---
titulo: "Orden T01: Scaffold de minerva-app"
tipo: orden
tarea: T01
hito: 1
agente: OpenCode
rama: tarea/01-scaffold
zona_critica: false
estado: aprobada
fuentes: []
relacionadas:
  - "[[plan-construccion]]"
  - "[[agentes]]"
  - "[[ADR-003-monolito-nextjs-typescript]]"
  - "[[ADR-004-datos-supabase-rls-y-zod]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

**Por qué existe:** Guarda la orden exacta entregada al ejecutor de la T01.
**Para qué sirve:** Trazabilidad: revisar la entrega contra lo que se pidió.
**Cómo se usa:** Copiar el bloque al agente asignado. Estado de la tarea en [[agentes]].

````
# ORDEN T01 — Scaffold de minerva-app

AGENTE: OpenCode (DeepSeek V4.1 Flash). Es boilerplate mecánico con
comandos verificables.
RAMA: tarea/01-scaffold (sobre main)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva (carpeta vacía; hacé
`git init` si no es repo, con rama principal `main`)

## Objetivo
Dejar creado el proyecto Next.js base con TypeScript estricto,
Tailwind, shadcn/ui y los scripts de verificación, más un AGENTS.md
con las reglas para todos los agentes.

## Contexto (decisiones ya tomadas, no las cambies)
- Producto: Minerva, SaaS multi-tenant para gimnasios en Bolivia.
  Monolito Next.js (App Router) + TypeScript estricto (CERO `any`) +
  Tailwind CSS + shadcn/ui, mobile-first, instalable como PWA (ADR-003).
- Datos: Supabase (PostgreSQL + Auth + RLS) con cliente oficial y
  validación Zod en toda entrada del servidor (ADR-004).
- Zona horaria: se guarda en UTC; la lógica de negocio usa
  America/La_Paz (ADR-007).
- Secretos: nunca en git. Viven en .env.local, que carga el dueño a
  mano. Nada con prefijo NEXT_PUBLIC_ salvo URL y anon key de Supabase.
- Gestor de paquetes: npm (no instalar pnpm ni yarn).
- Entorno: Windows 11, Node 24, npm 11, git 2.55. Sin Docker.

## Archivos que podés crear o tocar
Todo dentro de C:\Users\juice\Minerva: el proyecto Next.js, config de
Tailwind/shadcn, vitest.config.ts, .gitignore, .env.example, README.md
y AGENTS.md.

## Archivos y acciones PROHIBIDOS
- NO crear ni tocar nada fuera de C:\Users\juice\Minerva.
- NO crear carpeta supabase/, migraciones, clientes de Supabase, login,
  rutas de API ni lógica de negocio (son tareas posteriores).
- NO instalar @supabase/*, zod ni dependencias fuera de las pedidas.
- NO crear .env.local ni poner claves o tokens en ningún archivo.
- NO usar `any` ni `// @ts-ignore`.

## Pasos
1. En C:\Users\juice\Minerva: `git init -b main`, commit inicial con
   solo .gitignore (Node, .next, .env*.local, node_modules). Luego
   `git switch -c tarea/01-scaffold`.
2. Crear la app Next.js en el directorio actual con create-next-app:
   TypeScript, ESLint, Tailwind, App Router, directorio `src/`, alias
   `@/*`, sin Turbopack si da problemas. Usar npm.
3. tsconfig.json con `"strict": true`, `"noUncheckedIndexedAccess": true`
   y `"noImplicitOverride": true`. Agregar regla de ESLint
   `@typescript-eslint/no-explicit-any: "error"`.
4. Inicializar shadcn/ui (`npx shadcn@latest init`, tema neutral,
   CSS variables) y agregar solo el componente `button`.
5. Instalar Vitest y crear vitest.config.ts con el alias `@/*`. Crear
   un test de humo `src/lib/smoke.test.ts` que pruebe una función
   trivial `suma(a,b)` definida en `src/lib/smoke.ts`.
6. En package.json dejar estos scripts exactos:
   - "typecheck": "tsc --noEmit"
   - "lint": "next lint" (o `eslint .` si next lint no existe en esta
     versión)
   - "test": "vitest run"
   - "build": "next build"
7. Página inicial `src/app/page.tsx` con el texto "Minerva" y un
   botón shadcn. Layout con `lang="es"` y viewport mobile-first.
8. Crear .env.example con SOLO nombres, sin valores:
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   SUPABASE_SERVICE_ROLE_KEY=
   (con un comentario: "SERVICE_ROLE solo servidor, nunca NEXT_PUBLIC_")
9. Crear AGENTS.md en la raíz con EXACTAMENTE este contenido:

   ---- inicio AGENTS.md ----
   # Reglas para agentes de minerva-app
   Minerva: SaaS multi-tenant para gimnasios (Bolivia). Estas reglas
   valen para todo agente que trabaje en este repo.

   ## Stack (decidido, no se discute)
   - Next.js App Router + TypeScript estricto (CERO `any`) + Tailwind
     + shadcn/ui, mobile-first, PWA.
   - Supabase (PostgreSQL + Auth + RLS). Cliente oficial con tipos
     generados. Migraciones SQL versionadas en supabase/migrations.
   - Zod valida TODA entrada del servidor (body, query, params) y los
     formularios.
   - Zona horaria: persistir en UTC (timestamptz); lógica de vigencias
     y reportes en America/La_Paz. Fechas de vigencia son `date`.
   - Gestor de paquetes: npm.

   ## Seguridad
   - Nunca escribas claves, tokens ni contraseñas en ningún archivo
     versionado. Van en .env.local (lo carga el dueño a mano).
   - SUPABASE_SERVICE_ROLE_KEY solo en rutas de servidor de sistema
     (cron, webhooks, admin), nunca en componentes cliente ni con
     prefijo NEXT_PUBLIC_.
   - Toda tabla de negocio lleva tenant_id y RLS activo. La autorización
     por rol (dueno / recepcion) se verifica también en el servidor.

   ## Flujo de trabajo
   - Una tarea = un agente = una rama `tarea/NN-nombre`. No toques
     archivos fuera del alcance de tu orden.
   - Nada entra a main sin revisión del director técnico.
   - Antes de entregar corré: `npm run typecheck`, `npm run lint`,
     `npm run test`. Los tres deben pasar.
   - Zona crítica (migraciones SQL, RLS, login, cálculo de
     vencimientos, cron, webhook): pruebas obligatorias.
   - Commits chicos, mensaje en español e imperativo. No hagas push ni
     merge a main.
   - Si algo de la orden es ambiguo o imposible, no improvises:
     anotalo en "qué no pudiste hacer" de la entrega.
   ---- fin AGENTS.md ----

10. README.md corto: qué es Minerva (una línea), cómo instalar
    (`npm install`), cómo correr (`npm run dev`) y los 4 scripts.
11. Correr las comprobaciones y commitear en la rama
    tarea/01-scaffold (uno o varios commits). NO hacer merge ni push.

## Criterios de aceptación (corré cada uno y pegá la salida)
1. `npm run typecheck` -> termina sin errores.
2. `npm run lint` -> termina sin errores ni warnings de `any`.
3. `npm run test` -> 1 archivo, 1 test, pasa.
4. `npm run build` -> termina con éxito.
5. `git status` -> árbol limpio; `git branch --show-current` ->
   tarea/01-scaffold.
6. `git ls-files` NO contiene .env.local ni node_modules ni .next.
7. Búsqueda de `any` tipado explícito en src/ -> cero coincidencias.

## Entrega (pegame esto de vuelta)
- Rama usada y salida de `git log --oneline`.
- Salida literal de los 4 comandos de los criterios 1 a 4.
- Lista de archivos creados (`git ls-files`).
- Versiones instaladas de next, react, tailwindcss, typescript y vitest.
- Qué NO pudiste hacer o qué decidiste distinto a la orden y por qué.
````
