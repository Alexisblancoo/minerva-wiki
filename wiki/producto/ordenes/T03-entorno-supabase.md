---
titulo: "Orden T03: Entorno validado y clientes de Supabase"
tipo: orden
tarea: T03
hito: 1
agente: OpenCode
rama: tarea/03-entorno-supabase
zona_critica: false
estado: aprobada
depende_de: [T01]
fuentes: []
relacionadas:
  - "[[hito-1-tareas]]"
  - "[[agentes]]"
  - "[[ADR-004-datos-supabase-rls-y-zod]]"
  - "[[seguridad]]"
creado: 2026-11-15
actualizado: 2026-11-15
confianza: alta
---

**Por qué existe:** Guarda la orden exacta entregada al ejecutor de la T03.
**Para qué sirve:** Trazabilidad: revisar la entrega contra lo que se pidió.
**Cómo se usa:** Copiar el bloque a OpenCode. Puede correr en paralelo con [[T02-pwa]] y [[T20-calculo-vigencias]]: no comparten archivos. Al cerrar, `/cerrar-tarea T03`.

````
# ORDEN T03 — Entorno validado con Zod y clientes de Supabase

AGENTE: OpenCode. Configuración y código de infraestructura acotado.
RAMA: tarea/03-entorno-supabase (creada desde main actualizado)
DIRECTORIO DE TRABAJO: raíz del repo minerva-app (donde está
package.json). Leé AGENTS.md primero.

## Objetivo
Dejar instalados Supabase y Zod, con las variables de entorno
validadas y tres clientes de Supabase (navegador, servidor y admin)
listos para que las tareas siguientes los usen. NO se conecta a
ninguna base de datos en esta tarea.

## Contexto (decisiones ya tomadas, no las cambies)
- ADR-004: Supabase (PostgreSQL + Auth + RLS), cliente oficial, Zod
  valida toda entrada del servidor.
- Seguridad: SUPABASE_SERVICE_ROLE_KEY solo en código de servidor de
  sistema. Nunca en componentes cliente ni con prefijo NEXT_PUBLIC_.
- Todavía NO existe .env.local ni proyecto de Supabase conectado.
  Por eso `npm run build` y `npm run test` deben pasar SIN variables
  de entorno: la validación se hace al llamar una función, nunca al
  importar el módulo.
- Next 16.4.6 con App Router; `cookies()` es asíncrona. Antes de
  escribir los clientes, leé la guía de @supabase/ssr de la versión
  que quede instalada (node_modules/@supabase/ssr/README.md) y seguí
  su patrón actual de cookies (getAll / setAll). No copies patrones
  viejos de memoria.
- next.config.ts trae `cacheComponents` y `partialPrefetching`. NO
  los toques.

## Archivos que podés crear o tocar
- package.json y package-lock.json: SOLO para agregar
  @supabase/supabase-js, @supabase/ssr, zod y server-only como
  dependencies. Nada más.
- .env.example: agregar SUPABASE_DB_URL= (solo el nombre, con un
  comentario "cadena de conexión para migraciones, solo local").
- src/lib/env.schema.ts
- src/lib/env.schema.test.ts
- src/lib/env.ts
- src/lib/env.server.ts
- src/lib/supabase/browser.ts
- src/lib/supabase/server.ts
- src/lib/supabase/admin.ts
- src/lib/supabase/guardia-secretos.test.ts
- README.md: sección corta "Variables de entorno".

## Archivos y acciones PROHIBIDOS
- NO crear .env.local ni escribir claves, URLs reales o tokens en
  ningún archivo.
- NO crear supabase/, migraciones, login, proxy/middleware, rutas de
  API ni páginas.
- NO tocar src/app/*, src/components/*, next.config.ts, AGENTS.md.
- NO agregar otras dependencias. NO usar `any` ni `// @ts-ignore`.
- NO leer `process.env` fuera de env.ts y env.server.ts.

## Pasos
1. `git switch main && git pull && git switch -c
   tarea/03-entorno-supabase`.
2. `npm install @supabase/supabase-js @supabase/ssr zod server-only`.
3. src/lib/env.schema.ts (puro, sin efectos, sin "server-only"):
   - `publicEnvSchema`: NEXT_PUBLIC_SUPABASE_URL (URL https válida) y
     NEXT_PUBLIC_SUPABASE_ANON_KEY (string no vacío).
   - `serverEnvSchema`: SUPABASE_SERVICE_ROLE_KEY (string no vacío).
   - `parsePublicEnv(source)` y `parseServerEnv(source)`: reciben un
     objeto tipo `Record<string, string | undefined>`, devuelven el
     objeto tipado o lanzan un Error cuyo mensaje lista los NOMBRES
     de las variables faltantes o inválidas, NUNCA sus valores.
4. src/lib/env.ts: exporta `getPublicEnv()`, que llama a
   `parsePublicEnv` pasando las dos variables NEXT_PUBLIC_ leídas de
   forma literal (`process.env.NEXT_PUBLIC_SUPABASE_URL`, etc., para
   que Next las reemplace en el cliente). Evaluación perezosa.
5. src/lib/env.server.ts: primera línea `import "server-only";`.
   Exporta `getServerEnv()` con `parseServerEnv(process.env)`.
   Evaluación perezosa.
6. src/lib/supabase/browser.ts: `createSupabaseBrowserClient()` con
   `createBrowserClient` de @supabase/ssr y `getPublicEnv()`.
7. src/lib/supabase/server.ts: `import "server-only";`.
   `createSupabaseServerClient()` asíncrona, con `createServerClient`
   y las cookies de `next/headers` según el patrón de la versión
   instalada.
8. src/lib/supabase/admin.ts: `import "server-only";`.
   `createSupabaseAdminClient()` con `createClient` de
   @supabase/supabase-js, la service role key de `getServerEnv()` y
   `auth: { persistSession: false, autoRefreshToken: false }`.
   Comentario arriba: solo para cron, webhooks y scripts de admin.
9. src/lib/env.schema.test.ts (Vitest):
   - Acepta un entorno válido.
   - Rechaza URL que no es https, clave vacía y variable ausente.
   - El mensaje de error contiene el nombre de la variable y NO
     contiene el valor que se le pasó.
10. src/lib/supabase/guardia-secretos.test.ts (Vitest, node:fs,
    recorre src/ sin dependencias nuevas):
    - Ningún archivo de src/ contiene la cadena
      "NEXT_PUBLIC_SUPABASE_SERVICE".
    - Ningún archivo que contenga la directiva "use client" importa
      desde "supabase/admin" ni desde "env.server".
    - admin.ts y env.server.ts contienen `import "server-only"`.
11. README.md: sección "Variables de entorno" de 6 líneas como
    máximo: cuáles son, que van en .env.local, que la service role
    es solo de servidor.
12. Commits chicos en español e imperativo. NO push, NO merge a main.

## Criterios de aceptación (corré cada uno y pegá la salida)
1. `npm run typecheck` -> sin errores.
2. `npm run lint` -> sin errores.
3. `npm run test` -> pasan todos, sin .env.local presente.
4. `npm run build` -> éxito, sin .env.local presente.
5. `git diff main --stat` -> solo archivos de la lista permitida.
6. `git diff main -- package.json` -> solo las 4 dependencias nuevas.
7. `git status` limpio y `git branch --show-current` ->
   tarea/03-entorno-supabase.

## Entrega (pegame esto de vuelta)
- Rama usada y `git log --oneline main..HEAD`.
- Salida literal de los criterios 1 a 6.
- Versiones instaladas de las 4 dependencias.
- Qué NO pudiste hacer o qué decidiste distinto a la orden y por qué.
````
