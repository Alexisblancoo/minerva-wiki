---
titulo: "Orden T07: Proxy de sesión, guardas por rol y rutas protegidas"
tipo: orden
tarea: T07
hito: 1
agente: Codex
rama: tarea/07-guardas-rol
zona_critica: true
estado: aprobada
depende_de: [T06]
fuentes: []
relacionadas:
  - "[[hito-1-tareas]]"
  - "[[agentes]]"
  - "[[seguridad]]"
  - "[[multi-tenant-rls]]"
  - "[[rutas-servidor]]"
  - "[[T06-login]]"
  - "[[T10-estructura-ui]]"
creado: 2026-11-16
actualizado: 2026-11-16
confianza: media
---

**Por qué existe:** Guarda la orden exacta entregada al ejecutor de la T07.
**Para qué sirve:** Cierra el requisito del Hito 1 "recepción no puede entrar a vistas exclusivas del dueño" y deja el contrato (`RUTAS`, `getContexto`, `requerirRol`) que usa [[T10-estructura-ui]].
**Cómo se usa:** El fundador la lanza con Codex en `C:\Users\juice\Minerva-tareas\07-guardas-rol` (comando al final). Corre sola: es la única tarea pesada de la ola 4 hasta que se integre. Al cerrar, `/cerrar-tarea T07`.

> **Decisiones tomadas al escribirla (2026-11-16):**
> - Rutas del Hito 1: `/panel` (solo dueño, inicio del dueño), `/hoy` (ambos, inicio de recepción), `/socios` y `/pagos` (ambos), `/ajustes` (solo dueño). `/sin-acceso` para cuentas sin gimnasio activo.
> - Recepción que entra a una ruta del dueño: redirección a su inicio (`/hoy`), sin mensaje.
> - Usuario con membresía activa en varios gimnasios: se usa la más antigua (`created_at`). El selector de gimnasio queda para después.
> - El proxy solo refresca la sesión y hace la redirección optimista; la autorización real se hace en el servidor, en cada página.

````
# ORDEN T07 — Proxy de sesión, guardas por rol y rutas protegidas

AGENTE: Codex. ZONA CRÍTICA: autorización. Pruebas obligatorias.
RAMA: tarea/07-guardas-rol (YA CREADA por el director técnico)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\07-guardas-rol
(ya tiene .env.local y node_modules). No toques otras carpetas.
Leé AGENTS.md primero. En PowerShell usá npm.cmd y npx.cmd.
La máquina tiene poca RAM: corré los comandos de a uno (nunca build y
pruebas a la vez) y detené `npm run start` apenas lo uses.

## Codificación (obligatorio)
- Creá y editá archivos SOLO con apply_patch. NUNCA escribas archivos
  desde PowerShell (Set-Content, Out-File, >, echo): los acentos se
  rompen.
- El criterio 8 lo verifica. Si marca algo, arreglá el texto roto; NO
  toques archivos fuera de tu lista para que pase (si creés que es un
  falso positivo, anotalo en la entrega).

## Objetivo
1. Un proxy que refresque la sesión de Supabase en cada pedido y mande
   a /login a quien no tiene sesión.
2. Guardas de servidor que sepan, para el usuario actual, en qué
   gimnasio está y con qué rol, y que impidan a recepción entrar a las
   rutas del dueño.
3. Las rutas de la app creadas (contenido mínimo; la UI es la T10).

## Contexto (decisiones ya tomadas, no las cambies)
- Next 16.4.6 con `cacheComponents` ACTIVADO. Antes de escribir, leé:
  node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md
  node_modules/next/dist/docs/01-app/02-guides/authentication.md
  node_modules/next/dist/docs/01-app/02-guides/authentication-with-cache-components.md
  Lo que lee cookies o la sesión va dentro de un componente detrás de
  <Suspense>, nunca con await en el nivel superior de un layout.
- En Next 16 el archivo se llama proxy.ts (NO middleware.ts) y va en
  src/ porque el proyecto usa src/app.
- Ya existen: src/lib/supabase/server.ts (createSupabaseServerClient),
  src/lib/auth/sesion.ts (getUsuarioActual, usa getUser()),
  src/lib/auth/acciones.ts (iniciarSesion redirige a "/").
- Tablas: tenants(id, nombre, ...) y tenant_users(tenant_id, user_id,
  rol 'dueno'|'recepcion', activo, created_at). La RLS ya limita lo que
  cada usuario ve: consultá con el cliente de servidor (clave anon +
  sesión), NUNCA con la service role.
- NUNCA uses getSession() para autorizar. Usá getUser().
- @supabase/ssr 0.12.7: en el proxy, `setAll(cookiesToSet, headers)`
  recibe headers anti-caché (Cache-Control, Expires, Pragma). Aplicá
  las cookies Y esos headers a la respuesta (ver el ejemplo en
  node_modules/@supabase/ssr/dist/main/types.d.ts). Si la respuesta es
  una redirección, copiá también las cookies a la redirección.

## Contrato (T10 lo usa: respetá nombres y tipos)
```ts
// src/lib/auth/permisos.ts  (puro, sin server-only, sin Supabase)
export type Rol = "dueno" | "recepcion";
export type RutaApp = {
  href: "/panel" | "/hoy" | "/socios" | "/pagos" | "/ajustes";
  titulo: string;          // "Panel", "Hoy", "Socios", "Pagos", "Ajustes"
  roles: readonly Rol[];
};
export const RUTAS: readonly RutaApp[];
// /panel y /ajustes: ["dueno"]; /hoy, /socios, /pagos: ["dueno","recepcion"]
export function puedeVer(rol: Rol, href: string): boolean;
// false para rutas que no están en RUTAS
export function rutaInicio(rol: Rol): "/panel" | "/hoy";
export type Membresia = { tenantId: string; tenantNombre: string; rol: Rol; creadaEn: string };
export function elegirMembresia(membresias: readonly Membresia[]): Membresia | null;
// la de created_at más antiguo; null si la lista está vacía

// src/lib/auth/contexto-datos.ts  (recibe el cliente, testeable)
export type ContextoTenant = {
  usuario: { id: string; email: string };
  tenantId: string;
  tenantNombre: string;
  rol: Rol;
};
export async function cargarContexto(
  supabase: SupabaseClient<Database>,
): Promise<ContextoTenant | null | "sin-membresia">;
// null = sin sesión; "sin-membresia" = sesión válida pero ninguna
// membresía activa. Usa getUser() y lee tenant_users activas con el
// nombre del tenant.

// src/lib/auth/contexto.ts  ("server-only")
export const getContexto: () => Promise<ContextoTenant | null | "sin-membresia">;
// envuelto en React cache() para no consultar dos veces por pedido
export async function requerirContexto(): Promise<ContextoTenant>;
// null -> redirect("/login"); "sin-membresia" -> redirect("/sin-acceso")
export async function requerirRol(href: RutaApp["href"]): Promise<ContextoTenant>;
// requerirContexto() y, si !puedeVer(rol, href), redirect(rutaInicio(rol))
```

## Comportamiento de rutas
- src/proxy.ts:
  - Refresca la sesión (createServerClient con request/response y
    getUser()).
  - Rutas públicas: /login, /sin-acceso. Sin usuario en cualquier otra
    ruta -> redirect 307 a /login.
  - Con usuario en /login -> redirect a "/".
  - matcher que EXCLUYA: _next/static, _next/image, favicon.ico,
    manifest.webmanifest, sw.js, icons/ y archivos con extensión de
    imagen. La PWA debe seguir funcionando.
  - El proxy NO consulta tenant_users (eso es del servidor).
- src/app/page.tsx: reemplazá su contenido. Detrás de <Suspense>, un
  componente que llama getContexto(): null -> redirect("/login");
  "sin-membresia" -> redirect("/sin-acceso"); si no,
  redirect(rutaInicio(rol)).
- src/app/(app)/{panel,hoy,socios,pagos,ajustes}/page.tsx: cada una
  con un componente detrás de <Suspense> que llama
  `await requerirRol("/<ruta>")` y muestra solo
  `<h1>{titulo}</h1>` (el título de RUTAS). La T10 les pone la UI.
  El <h1> va DENTRO del componente que llamó a requerirRol: con
  cacheComponents lo que queda fuera del Suspense se prerenderiza y se
  envía a cualquiera. Un redirect dentro de un Suspense puede llegar
  como 200 con redirección en el HTML; lo que importa es que el
  contenido protegido no se envíe.
- src/app/sin-acceso/page.tsx: "Tu cuenta no tiene un gimnasio
  activo. Hablá con el dueño de tu gimnasio." y un botón "Cerrar
  sesión" (cerrarSesion de acciones.ts). Si el usuario no tiene
  sesión, redirect("/login").
- NO crees src/app/(app)/layout.tsx (es de la T10).

## Archivos que podés crear o tocar
- src/proxy.ts
- src/lib/auth/permisos.ts y src/lib/auth/permisos.test.ts
- src/lib/auth/contexto-datos.ts
- src/lib/auth/contexto.ts
- src/app/page.tsx
- src/app/(app)/panel/page.tsx, hoy/page.tsx, socios/page.tsx,
  pagos/page.tsx, ajustes/page.tsx
- src/app/sin-acceso/page.tsx
- tests/integration/contexto.test.ts
- tests/integration/proxy.test.ts
- README.md: SOLO en la tabla "Estado", mover "Guardas por rol y proxy
  de sesión" a la columna "Listo".

## Archivos y acciones PROHIBIDOS
- NO middleware.ts. NO tocar next.config.ts, migraciones,
  src/lib/supabase/*, src/lib/env*, src/lib/auth/acciones.ts,
  src/lib/auth/autenticar.ts, ni las pruebas existentes.
- NO usar la service role fuera de las pruebas.
- NO agregar dependencias. NO `any`, `as any` ni `// @ts-ignore`.
- NO imprimir claves. NO hacer push ni merge.

## Pruebas
- src/lib/auth/permisos.test.ts (unitarias): puedeVer para cada ruta
  y rol (recepción NO ve /panel ni /ajustes); ruta desconocida ->
  false; rutaInicio de cada rol; elegirMembresia con lista vacía, una,
  y tres desordenadas (elige la más antigua).
- tests/integration/contexto.test.ts (contra Supabase; creá con el
  cliente admin usuarios `t07-<uuid>@example.test` y tenants, borrá
  todo en afterAll). Iniciá sesión con signInWithPassword en un cliente
  anon y pasáselo a cargarContexto:
  1. Sin sesión -> null.
  2. Dueño de A -> tenantId A, rol "dueno", tenantNombre correcto.
  3. Recepción de A -> rol "recepcion".
  4. Membresía desactivada (activo=false por admin) -> "sin-membresia".
  5. Usuario sin ninguna membresía -> "sin-membresia".
  6. Recepción en A (creada primero) y dueño en B (creada después)
     -> elige A con rol "recepcion".
- tests/integration/proxy.test.ts: importá `proxy` desde src/proxy.ts y
  llamalo con `new NextRequest("http://localhost/...")` SIN cookies:
  /panel -> 307 con location /login; /login -> pasa (no redirige);
  /sin-acceso -> pasa. Verificá también que `config.matcher` no
  coincide con /sw.js, /manifest.webmanifest ni /icons/icon-192.png
  (podés usar `unstable_doesProxyMatch` de "next/experimental/testing/server"
  si existe en esta versión; si no, probá la expresión del matcher
  con RegExp y explicalo).

## Criterios de aceptación (corré cada uno y pegá la salida)
1. `npm.cmd run typecheck` -> sin errores.
2. `npm.cmd run lint` -> sin errores.
3. `npm.cmd run test` -> pasan todos.
4. `npm.cmd run test:integration` dos veces -> pasan todas.
5. `npm.cmd run build` -> éxito, sin errores de prerender; las rutas
   /panel, /hoy, /socios, /pagos, /ajustes, /sin-acceso y /login en la
   lista, y "Proxy" mencionado.
6. Con `npm.cmd run start` en segundo plano:
   `curl.exe -s -o NUL -w "%{http_code} %{redirect_url}\n" http://localhost:3000/panel`
   -> 307 a /login. Lo mismo para /hoy y para /.
   `/login`, `/manifest.webmanifest` y `/sw.js` -> 200.
   Detené el servidor.
7. Con admin: 0 usuarios `t07-%@example.test` y 0 tenants de prueba.
8. Codificación:
   `node -e "const fs=require('fs');const {execSync}=require('child_process');const fl=execSync('git ls-files -m -o --exclude-standard',{encoding:'utf8'}).split(/\r?\n/).filter(f=>f&&/\.(ts|tsx|md|json|css)$/.test(f));const malos=fl.filter(f=>{const t=fs.readFileSync(f,'utf8').replace(/https?:\/\/\S+/g,'');return t.includes('\uFFFD')||/[a-zA-Z]\?[a-z]/.test(t.replace(/\?\?|\?\.|\? /g,''))});console.log(malos.length?'MAL: '+malos.join(', '):'OK: '+fl.length+' archivos')"`
   -> OK.
9. `git status --short` -> solo archivos permitidos.

## Git
No crees ni cambies ramas. Si tu sandbox no te deja escribir en .git,
no reintentes con bypass ni cambies configuración: dejá todo sin
commitear y anotalo. El director técnico commitea.

## Entrega (pegame esto de vuelta)
- Salida literal de los criterios 1 a 9.
- Cómo quedó el matcher y por qué no rompe la PWA.
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````

## Comando para lanzarla (PowerShell)
```powershell
Get-Content -Raw -Encoding utf8 "C:\Users\juice\Minerva-tareas\prompts\T07.txt" | codex exec -C "C:\Users\juice\Minerva-tareas\07-guardas-rol" -s workspace-write -c sandbox_workspace_write.network_access=true --add-dir "C:\Users\juice\AppData\Local\npm-cache" --add-dir "C:\Users\juice\.supabase" -
```

## Cierre (2026-11-17)
**APROBADA con correcciones del director técnico.** Proxy con `getUser()` que aplica las cookies y los headers anti-caché de `@supabase/ssr`; contexto con `cache()` de React y RLS (sin service role); cada página llama a `requerirRol` dentro de su `<Suspense>`, con el `<h1>` dentro. Correcciones:
- La redirección del proxy copiaba todos los headers de `NextResponse.next()`, incluido el interno `x-middleware-next`; ahora copia solo los anti-caché de Supabase.
- La prueba del matcher comparaba contra una copia de la expresión; ahora usa `config.matcher` real y comprueba también que `/panel`, `/hoy`, `/login` y `/` sí pasan por el proxy.
- `let response` fallaba el lint (Codex reportó lint limpio); cambiado a `const`.

Verificado: typecheck, lint, 56 pruebas, 49 de integración dos veces, build (`ƒ Proxy`), curl (307 a /login en `/panel`, `/hoy`, `/`; 200 en `/login`, manifest y `sw.js`), 0 residuos `t07-%` en la base. Commits `d34a9ea`, `e565d6e`, `c519cbc`, `67ff2f4`.
