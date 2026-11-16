---
titulo: "Orden T06: Login con correo y contraseña"
tipo: orden
tarea: T06
hito: 1
agente: Codex
rama: tarea/06-login
zona_critica: true
estado: aprobada
depende_de: [T04]
fuentes: []
relacionadas:
  - "[[hito-1-tareas]]"
  - "[[agentes]]"
  - "[[seguridad]]"
  - "[[rutas-servidor]]"
  - "[[ADR-004-datos-supabase-rls-y-zod]]"
  - "[[T03-entorno-supabase]]"
creado: 2026-11-16
actualizado: 2026-11-16
confianza: media
---

**Por qué existe:** Guarda la orden exacta entregada al ejecutor de la T06.
**Para qué sirve:** Trazabilidad: revisar la entrega contra lo que se pidió.
**Cómo se usa:** La lanza el director técnico con `codex exec -C` en `C:\Users\juice\Minerva-tareas\06-login`. Corre en paralelo con [[T05-revision-rls]] y [[T08-alta-admin]]. Al cerrar, `/cerrar-tarea T06`.

> **Decisión tomada al escribirla (2026-11-16):** se mantiene `cacheComponents` en `next.config.ts`. La guía oficial de Next 16 (`authentication-with-cache-components.md`) explica cómo leer la sesión con él: las partes que leen cookies van detrás de `<Suspense>`. La protección de rutas por rol y el proxy de sesión quedan para la T07.

````
# ORDEN T06 — Login con correo y contraseña

AGENTE: Codex. ZONA CRÍTICA: login. Pruebas obligatorias.
RAMA: tarea/06-login (YA CREADA por el director técnico)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\06-login
(ya tiene .env.local y node_modules). No toques otras carpetas.
Leé AGENTS.md primero. En PowerShell usá npm.cmd y npx.cmd.

## Codificación (obligatorio, falló en la T04)
- Esta tarea tiene textos en español con acentos (á é í ó ú ñ ¿ ¡).
- Creá y editá archivos SOLO con tu herramienta de edición de
  archivos (apply_patch). NUNCA escribas archivos desde PowerShell
  (Set-Content, Out-File, >, echo): ahí los acentos se convierten en
  "?" o en "�".
- Criterio 7 lo verifica. Si aparece un solo "?" entre letras, la
  tarea vuelve.

## Objetivo
Que un usuario creado en Supabase Auth pueda entrar con correo y
contraseña desde /login, salir, y que el servidor sepa quién es. Sin
registro público (las cuentas las crea el admin, tarea T08) y sin
recuperación de contraseña por ahora.

## Contexto (decisiones ya tomadas, no las cambies)
- Next 16.4.6, App Router, `cacheComponents` ACTIVADO: no lo apagues.
  Antes de escribir código, leé estas guías que vienen en el proyecto:
  node_modules/next/dist/docs/01-app/02-guides/authentication.md
  node_modules/next/dist/docs/01-app/02-guides/authentication-with-cache-components.md
  node_modules/next/dist/docs/01-app/02-guides/forms.md
  Lo que lee cookies o la sesión va detrás de <Suspense>.
- Clientes ya hechos: src/lib/supabase/server.ts
  (createSupabaseServerClient) y browser.ts. Usá el de servidor.
- Zod valida toda entrada del servidor (ADR-004).
- Seguridad:
  - Mismo mensaje para "correo no existe" y "contraseña incorrecta":
    "Correo o contraseña incorrectos." (no revelar qué cuentas
    existen).
  - Usá `supabase.auth.getUser()` (valida contra Supabase) para saber
    quién es el usuario en el servidor; NUNCA confíes en
    `getSession()` para autorizar.
  - No loguees contraseñas ni tokens.
- La protección de rutas por rol, el proxy de refresco de sesión y la
  redirección según rol son de la T07. Acá: después de entrar,
  redirigí a "/".
- UI mobile-first, en español, con componentes shadcn/ui.

## Archivos que podés crear o tocar
- src/app/login/page.tsx
- src/app/login/formulario-login.tsx (componente cliente)
- src/lib/auth/esquemas.ts y src/lib/auth/esquemas.test.ts
- src/lib/auth/autenticar.ts (lógica pura que recibe un
  SupabaseClient; la usan la acción y las pruebas)
- src/lib/auth/acciones.ts ("use server": iniciarSesion, cerrarSesion)
- src/lib/auth/sesion.ts ("server-only": getUsuarioActual)
- src/app/page.tsx: SOLO para mostrar, detrás de <Suspense>, "Sesión
  iniciada como <correo>" con un botón "Cerrar sesión", o un enlace
  "Entrar" a /login si no hay sesión.
- src/components/ui/: SOLO los componentes que agregue
  `npx.cmd shadcn@4.23.0 add input label card` (si agrega
  dependencias a package.json, está permitido solo por ese comando).
- tests/integration/login.test.ts
- README.md: SOLO agregar en la tabla "Estado" que el login está
  listo (mover "Login y sesión" a la columna "Listo" como "Login").

## Archivos y acciones PROHIBIDOS
- NO crear proxy.ts ni middleware.ts (es la T07).
- NO tocar next.config.ts, migraciones, src/lib/supabase/*,
  src/lib/env*, AGENTS.md.
- NO crear registro público, ni magic link, ni OAuth.
- NO usar `any`, `as any` ni `// @ts-ignore`.
- NO imprimir claves. NO hacer push ni merge.

## Contrato
```ts
// esquemas.ts
export const credencialesSchema: z.ZodType<{ email: string; password: string }>;
// email válido, recortado y en minúsculas; password de 8 a 72 caracteres.

// autenticar.ts
export type ResultadoLogin =
  | { ok: true; userId: string }
  | { ok: false; error: "validacion" | "credenciales" | "servicio" };
export async function autenticar(
  supabase: SupabaseClient,
  entrada: unknown,
): Promise<ResultadoLogin>;

// sesion.ts
export async function getUsuarioActual(): Promise<{ id: string; email: string } | null>;

// acciones.ts
export async function iniciarSesion(estadoPrevio: EstadoLogin, formData: FormData): Promise<EstadoLogin>;
export async function cerrarSesion(): Promise<void>;
```
- iniciarSesion: valida con autenticar; si ok, redirect("/"); si no,
  devuelve el mensaje en español para mostrar (validación: "Revisá el
  correo y la contraseña."; credenciales: "Correo o contraseña
  incorrectos."; servicio: "No pudimos conectar. Probá de nuevo.").
- cerrarSesion: signOut y redirect("/login").

## UI de /login
- Título "Entrar a Minerva", campos Correo y Contraseña con <Label>,
  `autoComplete="email"` y `autoComplete="current-password"`,
  `type="email"` y `type="password"`, botón "Entrar" que se deshabilita
  y dice "Entrando…" mientras envía (useActionState).
- El error se muestra en un elemento con `role="alert"`.
- Se ve bien en 360 px de ancho.

## Pruebas
- src/lib/auth/esquemas.test.ts (unitarias): acepta credenciales
  válidas y normaliza el correo; rechaza correo inválido, contraseña
  de 7 y de 73 caracteres, y campos ausentes.
- tests/integration/login.test.ts (contra Supabase, con el cliente
  admin crea un usuario `t06-<uuid>@example.test` con contraseña al
  azar, y lo borra en afterAll):
  1. autenticar con la contraseña correcta -> ok y userId correcto.
  2. contraseña incorrecta -> error "credenciales".
  3. correo que no existe -> error "credenciales" (el mismo).
  4. correo mal formado -> error "validacion" sin llamar a Supabase.
  5. después de un intento fallido, `getUser()` del mismo cliente no
     devuelve usuario.

## Criterios de aceptación (corré cada uno y pegá la salida)
1. `npm.cmd run typecheck` -> sin errores.
2. `npm.cmd run lint` -> sin errores.
3. `npm.cmd run test` -> pasan todos.
4. `npm.cmd run test:integration` dos veces -> pasan todas (las de la
   T04 y las tuyas).
5. `npm.cmd run build` -> éxito, sin errores de prerender por leer
   cookies fuera de <Suspense>; /login aparece en la lista de rutas.
6. `npm.cmd run start` en segundo plano y
   `curl.exe -s -o NUL -w "%{http_code}" http://localhost:3000/login`
   -> 200. Detené el servidor.
7. Codificación:
   `node -e "const fs=require('fs');const {execSync}=require('child_process');const fl=execSync('git ls-files -m -o --exclude-standard',{encoding:'utf8'}).split(/\r?\n/).filter(f=>f&&/\.(ts|tsx|md|json|css)$/.test(f));const malos=fl.filter(f=>{const t=fs.readFileSync(f,'utf8');return t.includes('\uFFFD')||/[a-zA-Z]\?[a-z]/.test(t.replace(/\?\?|\?\.|\? /g,''))});console.log(malos.length?'MAL: '+malos.join(', '):'OK: '+fl.length+' archivos')"`
   -> OK.
8. `git status --short` -> solo archivos permitidos.

## Git
No crees ni cambies ramas. Si tu sandbox no te deja escribir en .git,
no reintentes con bypass ni cambies configuración: dejá todo sin
commitear y anotalo. El director técnico commitea.

## Entrega (pegame esto de vuelta)
- Salida literal de los criterios 1 a 8.
- Cómo resolviste leer la sesión con cacheComponents (qué va detrás
  de <Suspense>).
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````

## Cierre (2026-11-16)
**APROBADA.** La primera corrida se cortó por falta de memoria; la segunda continuó sobre el trabajo a medias. `getUsuarioActual` usa `getUser()`; la sesión se lee en `EstadoSesion` detrás de `<Suspense>`, así `/` queda como prerender parcial y `/login` estático. Mismo error para correo inexistente y contraseña incorrecta. Verificado por el director técnico: typecheck, lint, 53 pruebas, 21 de integración y build. El director técnico revirtió un cambio fuera de alcance (quitó el logo de un badge del README para pasar el criterio de codificación) y corrigió una fila duplicada en la tabla de estado. Commits `a5146ca`, `1a1028e`, `46c9e50`.
