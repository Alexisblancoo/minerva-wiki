---
titulo: "Orden T10: Estructura de la app por rol, mobile-first"
tipo: orden
tarea: T10
hito: 1
agente: Antigravity
rama: tarea/10-estructura-ui
zona_critica: false
estado: aprobada
depende_de: [T07]
fuentes: []
relacionadas:
  - "[[hito-1-tareas]]"
  - "[[agentes]]"
  - "[[T07-guardas-rol]]"
  - "[[T11-verificacion-hito-1]]"
creado: 2026-11-16
actualizado: 2026-11-16
confianza: media
---

**Por qué existe:** Guarda la orden exacta entregada al ejecutor de la T10.
**Para qué sirve:** Que la app tenga su esqueleto visible (encabezado, navegación por rol y pantallas vacías) sobre el que los Hitos 2 y 3 ponen socios, pagos y control de puerta.
**Cómo se usa:** Se lanza **después de integrar [[T07-guardas-rol]]**: el director técnico crea la rama desde ese `main` y deja las carpetas hechas (el sandbox de Antigravity no puede crearlas). El fundador abre `C:\Users\juice\Minerva-tareas\10-estructura-ui` en Antigravity y pega la orden. El director técnico corre test y build, commitea, y pasa la skill `impeccable` en la revisión de diseño. Al cerrar, `/cerrar-tarea T10`.

````
# ORDEN T10 — Estructura de la app por rol, mobile-first

AGENTE: Antigravity. ZONA CRÍTICA: no (pero no debilites las guardas).
RAMA: tarea/10-estructura-ui (YA CREADA por el director técnico)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\10-estructura-ui
No toques otras carpetas. Leé AGENTS.md primero.
Las carpetas que necesitás YA EXISTEN (src/components/app/). Si tu
sandbox no te deja correr comandos, escribí el código igual y anotalo:
el director técnico corre typecheck, lint, test y build.

## Objetivo
Esqueleto de la app para el celular de la recepcionista y del dueño:
encabezado con el nombre del gimnasio, navegación según el rol y una
pantalla vacía amable en cada sección, que diga qué va a haber ahí.

## Contexto (decisiones ya tomadas, no las cambies)
- Next 16 App Router con `cacheComponents` ACTIVADO. Leé
  node_modules/next/dist/docs/01-app/02-guides/authentication-with-cache-components.md
  Regla: nada de `await` de sesión en el nivel superior de un layout.
  Lo que lee la sesión va en un componente propio detrás de
  <Suspense>, y {children} queda FUERA de ese Suspense.
- Ya existe (T07), NO lo cambies:
  - src/lib/auth/permisos.ts: `RUTAS` (href, titulo, roles), `Rol`,
    `puedeVer`, `rutaInicio`.
  - src/lib/auth/contexto.ts: `getContexto()`, `requerirContexto()`,
    `requerirRol(href)` -> { usuario: {id, email}, tenantId,
    tenantNombre, rol }.
  - src/app/(app)/{panel,hoy,socios,pagos,ajustes}/page.tsx: cada una
    llama `requerirRol` dentro de un componente con <Suspense>.
    CONSERVÁ esa llamada en cada página.
  - src/lib/auth/acciones.ts: `cerrarSesion` (server action).
- REGLA DE SEGURIDAD: todo lo visible de cada página (título,
  descripción, ícono) se dibuja DENTRO del componente que llamó a
  `requerirRol`, nunca fuera de su <Suspense>. Lo que queda fuera va
  en la parte estática y se le envía a cualquiera, incluso a recepción
  en /panel. Fuera del Suspense solo puede ir un esqueleto genérico.
- La navegación sale de `RUTAS` filtrada con `puedeVer(rol, href)`.
  NO dupliques la lista de rutas ni los roles en otro lado.
- shadcn/ui ya tiene button, card, input, label en src/components/ui/.
  Íconos: lucide-react (ya instalado). Tailwind 4 con los tokens de
  src/app/globals.css (bg-background, text-muted-foreground, etc.).
- Español de Bolivia con voseo, como el resto ("Revisá", "Probá").

## Diseño
- Mobile-first, pensado para 360 px. Áreas táctiles de 44 px o más.
- Celular (< md): barra de navegación inferior fija con ícono + texto
  corto, respetando `env(safe-area-inset-bottom)` (el viewport ya usa
  viewportFit cover). El contenido deja espacio para que la barra no
  lo tape.
- md o más: la misma navegación como columna lateral a la izquierda.
- Encabezado: nombre del gimnasio (tenantNombre) a la izquierda; a la
  derecha un botón con el correo/ícono de usuario que abre un menú
  simple (puede ser <details>) con el correo y "Cerrar sesión".
- Ítem activo: marcado con color y `aria-current="page"` (usá
  usePathname en un componente cliente).
- Íconos sugeridos: Panel = LayoutDashboard, Hoy = DoorOpen,
  Socios = Users, Pagos = Wallet, Ajustes = Settings.
- Sobrio y legible: fondo claro, un solo color de acento (el
  primary del tema), sin gradientes ni sombras exageradas, sin
  emojis. Mientras carga la sesión, un esqueleto del mismo tamaño
  (sin saltos de diseño).

## Pantallas vacías (texto exacto del título; la descripción podés
## mejorarla manteniendo la idea)
- /panel: "Panel del gimnasio" — "Acá vas a ver cuánto entró este
  mes, quién venció y quién está por vencer."
- /hoy: "Hoy" — "Acá vas a buscar a un socio en la puerta y ver al
  instante si está al día."
- /socios: "Socios" — "Todavía no hay socios cargados. Pronto vas a
  poder registrarlos desde acá."
- /pagos: "Pagos" — "Acá vas a registrar los pagos y renovar
  membresías."
- /ajustes: "Ajustes" — "Datos del gimnasio, planes y cuentas del
  personal."

## Archivos que podés crear o tocar
- src/app/(app)/layout.tsx (nuevo)
- src/app/(app)/{panel,hoy,socios,pagos,ajustes}/page.tsx (solo el
  contenido visual; conservá `requerirRol`)
- src/components/app/encabezado-app.tsx
- src/components/app/menu-usuario.tsx
- src/components/app/navegacion-app.tsx (cliente: inferior + lateral)
- src/components/app/estado-vacio.tsx (ícono, título, descripción)
- src/components/app/esqueleto-app.tsx
- src/components/app/iconos-rutas.ts (mapa href -> ícono de lucide)
- README.md: SOLO en la tabla "Estado", mover "Estructura de pantallas
  por rol" a la columna "Listo".

## Archivos y acciones PROHIBIDOS
- NO tocar src/lib/, src/proxy.ts, src/app/page.tsx, src/app/login/,
  src/app/sin-acceso/, src/components/ui/, migraciones, pruebas,
  package.json ni configuración.
- NO agregar dependencias ni componentes de shadcn nuevos.
- NO `any`, `as any` ni `// @ts-ignore`. NO hacer push ni merge.
- Archivos de texto en UTF-8; revisá que los acentos se vean bien.

## Criterios de aceptación (corré los que tu sandbox permita y pegá
## la salida; anotá los que no pudiste)
1. `npm run typecheck` -> sin errores.
2. `npm run lint` -> sin errores.
3. `npm run test` -> pasan todos.
4. `npm run build` -> éxito, sin errores de prerender.
5. Cada página de (app) sigue llamando `requerirRol` con su ruta:
   `git diff main -- "src/app/(app)"` lo muestra.
6. Captura o descripción a 360 px y a 1280 px de /hoy (si podés
   abrir el navegador con una sesión de recepción).
7. `git status --short` -> solo archivos permitidos.

## Git
Si tu sandbox no te deja escribir en .git, no reintentes con bypass:
dejá todo sin commitear y anotalo. El director técnico commitea.

## Entrega (pegame esto de vuelta)
- Salida de los criterios que pudiste correr.
- Cómo separaste lo que lee la sesión de {children} en el layout.
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````

## Cierre (2026-11-17)
**APROBADA sin correcciones.** Layout sin `await` en el nivel superior: `MarcoSesion` (encabezado y navegación) detrás de su propio `<Suspense>` y `{children}` afuera. Cada página dibuja su `EstadoVacio` después de `requerirRol`; verificado en el build que las partes estáticas de `/panel`, `/ajustes` y `/hoy` solo contienen esqueletos. Navegación desde `RUTAS` con `puedeVer`, `aria-current`, áreas táctiles de 44 px y `safe-area-inset-bottom`. El sandbox de Antigravity no pudo correr test, build ni git: el director técnico verificó typecheck, lint, 56 pruebas, 49 de integración y build, y commiteó (3 commits). Integrada en `main` (`b8017fc`).

**Crítica de diseño (skill impeccable, solo código):** detector sin hallazgos. Pendiente para antes del Hito 2: no hay identidad visual (el `primary` es el negro por defecto de shadcn, así que el ítem activo se distingue poco); conviene definir PRODUCT.md y DESIGN.md. Menor: el esqueleto de la barra inferior muestra 3 lugares y el dueño ve 5.
