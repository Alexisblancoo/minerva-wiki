---
titulo: "Orden T16: Pantallas de socios y pagos"
tipo: orden
tarea: T16
hito: 2
agente: Antigravity
rama: tarea/16-pantallas-socios-pagos
zona_critica: false
estado: aprobada
depende_de: [T14, T15]
fuentes: []
relacionadas:
  - "[[hito-2-tareas]]"
  - "[[T14-servidor-nucleo]]"
  - "[[T15-pantalla-planes]]"
  - "[[ADR-014-identidad-visual-afiche-de-velada]]"
creado: 2026-11-18
actualizado: 2026-11-18
confianza: media
---

**Por qué existe:** Es el corazón de la demo: recepción busca al socio, ve si está al día y registra el pago.
**Para qué sirve:** Cierra el Hito 2: alta, edición, baja y búsqueda de socios, registro de pagos con fechas en La Paz y lista de pagos.
**Cómo se usa:** Pasa a `lista` cuando la [[T15-pantalla-planes]] esté integrada (reutiliza su patrón de formulario). Se lanza en Antigravity igual que la T15, en `C:\Users\juice\Minerva-tareas\16-pantallas-socios-pagos`. Al cerrar, `/cerrar-tarea T16` y verificación del Hito 2 contra [[plan-construccion]].

````
# ORDEN T16 — Pantallas de socios y pagos

AGENTE: Antigravity. ZONA CRÍTICA: no (pero no debilites las guardas).
RAMA: tarea/16-pantallas-socios-pagos (YA CREADA). CARPETA DE TRABAJO:
C:\Users\juice\Minerva-tareas\16-pantallas-socios-pagos (las carpetas
nuevas ya están creadas). Trabajá SOLO dentro de esa carpeta.

## Leé primero
AGENTS.md, DESIGN.md, PRODUCT.md, src/app/(app)/ajustes/planes/ (patrón
de páginas y formulario de la T15: copialo), src/lib/socios/,
src/lib/pagos/, src/lib/planes/datos.ts,
src/app/(app)/socios/acciones.ts y src/app/(app)/pagos/acciones.ts (ya
existen, NO los modifiques).

## Reglas de esta app (obligatorias)
- Las mismas de la T15: cada page.tsx con un componente async interno
  que empieza con `await requerirRol("/socios")` (o "/pagos" en
  /pagos), dentro de <Suspense fallback={<EsqueletoPagina />}>.
  `params` y `searchParams` son Promises: se esperan DENTRO del Suspense.
- Datos con createSupabaseServerClient() + src/lib/socios/datos.ts,
  src/lib/pagos/datos.ts y listarPlanes({ soloActivos: true }).
  Escritura SOLO con las acciones existentes.
- "Hoy" = hoyEnLaPaz(new Date()) de src/lib/vigencia, calculado en el
  servidor dentro del Suspense.
- El estado del socio SIEMPRE con describirEstado(hoy, vencimiento) de
  src/lib/socios/estado.ts: la etiqueta escrita (nunca solo color) y el
  detalle. Tono -> color: ok text-estado-ok, aviso text-estado-aviso,
  vencido text-destructive, neutro text-muted-foreground.
- Solo tokens y las clases titular / rotulo; bordes de 1 px; sin sombras
  de tarjeta; nada de grano ni Trazo (son pantallas de trabajo, salvo
  EstadoVacio). 44 px mínimo en lo tocable. Mobile-first a 360 px:
  recepción usa esto de pie, con una mano.
- Español de Bolivia con voseo, sin emojis. No instales nada.

## Qué construir
1. src/app/(app)/socios/page.tsx: título "Socios" y botón "Nuevo socio".
   Buscador: <form method="get"> con un Input type="search" name="q"
   (placeholder "Nombre o CI", h-12, autoFocus solo si viene q) y botón
   "Buscar". Lista con buscarSocios({ q }): cada fila (64 px, toda
   tocable, lleva a /socios/[id]) muestra el nombre (font-semibold), a
   la derecha la etiqueta del estado con su tono (rotulo) y debajo el
   detalle en text-sm. Casilla "Ver también dados de baja"
   (incluirInactivos=1 en la URL). Sin resultados con q: "No encontramos
   a «q». Revisá cómo se escribe o buscá por CI." Sin socios:
   EstadoVacio "Todavía no hay socios. Registrá el primero con «Nuevo socio»."
2. src/app/(app)/socios/formulario-socio.tsx ("use client"): campos
   nombreCompleto ("Nombre completo", autoComplete off), telefono
   ("Celular (WhatsApp)", type tel, inputMode tel, ayuda "Ej. 70012345")
   y documento ("CI (opcional)"). Props `socio?` y `accion`.
3. src/app/(app)/socios/nuevo/page.tsx: "Nuevo socio" + formulario con
   crearSocioAccion.
4. src/app/(app)/socios/[id]/page.tsx (la ficha):
   - Nombre en titular. Debajo, el estado en grande: etiqueta en titular
     con su tono y el detalle. Si el socio está inactivo, aviso "Dado de
     baja".
   - Si searchParams.pago === "ok": banda de confirmación
     (border-estado-ok, texto "Pago registrado. Vence el DD/MM/AAAA.",
     con role="status").
   - Botón principal grande (size lg, ancho completo en móvil):
     "Registrar pago" -> /socios/[id]/pago.
   - Datos: celular (como enlace tel:) y CI.
   - "Pagos": lista de los pagos (fecha de pago DD/MM/AAAA, plan,
     monto "200 Bs", método, "Del DD/MM al DD/MM"). Sin pagos: "Todavía
     no registró pagos."
   - Abajo: enlace "Editar datos" (-> /socios/[id]/editar) y formulario
     con botón outline "Dar de baja" o "Volver a dar de alta"
     (cambiarEstadoSocioAccion.bind(null, id, "inactivo"|"activo")).
   - Socio inexistente: notFound().
5. src/app/(app)/socios/[id]/editar/page.tsx: formulario con
   editarSocioAccion ligada al id.
6. src/app/(app)/socios/[id]/pago/page.tsx + formulario-pago.tsx ("use
   client"): título "Registrar pago" y el nombre del socio y su estado
   actual. Planes activos como opciones grandes (radio buttons
   estilizados, 56 px, nombre + duración + precio). Al elegir un plan,
   el monto (montoBs) se completa con su precio y se puede cambiar.
   Método con 4 opciones en fila (radio: Efectivo, QR, Transferencia,
   Otro). Botón "Registrar pago" (lg, ancho completo). Usa
   registrarPagoAccion.bind(null, socioId). Sin planes activos: mensaje
   "No hay planes activos. El dueño los crea en Ajustes → Planes."
7. src/app/(app)/pagos/page.tsx: título "Pagos". Lista de listarPagos():
   socio (lleva a su ficha), plan, monto, método y fecha y hora de pago
   en America/La_Paz (Intl.DateTimeFormat("es-BO", { timeZone:
   "America/La_Paz" })). Sin pagos: EstadoVacio. NO muestres totales
   (los ingresos son del panel del dueño, Hito 3).
8. Enlace "← Socios" o "← Volver a la ficha" arriba de cada pantalla interna.

## Archivos que podés crear o tocar
Todo dentro de src/app/(app)/socios/ y src/app/(app)/pagos/ EXCEPTO los
dos acciones.ts.

## PROHIBIDO
- Tocar src/lib, los acciones.ts, src/components/ui, globals.css,
  proxy.ts, package.json, ajustes/.
- any, // @ts-ignore. Comandos git que escriban.

## Criterios (corré los que tu sandbox permita y pegá la salida; anotá
## los que no pudiste)
1. `npm run typecheck` -> sin errores.
2. `npm run lint` -> sin errores.
3. `npm run build` -> éxito, sin errores de prerender.
4. Cada page.tsx nueva llama a requerirRol dentro del Suspense.
5. `git status --short` -> solo archivos permitidos.

## Entrega (pegame esto de vuelta)
- Salida de los criterios que pudiste correr.
- Lista de archivos creados o modificados.
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````

## Cierre (2026-11-18)
**APROBADA con un ajuste menor.** Las 6 páginas llaman a `requerirRol` dentro del Suspense y las partes pre-renderizadas de `/socios`, `/pagos` y `/socios/nuevo` no contienen datos. El estado va escrito con `describirEstado`, los errores están vinculados a sus campos y el formulario de pago completa el monto con el precio del plan. Ajuste del director técnico: foco visible con teclado en las opciones de plan y método, que son radios ocultos. El sandbox no pudo correr test, build ni git. Lo corrí yo: typecheck, lint, 88 pruebas, build y las 13 pruebas de rutas de la T11 contra el servidor de producción. Además, una prueba de humo temporal contra el servidor:
- recepción busca por nombre y por CI y ve la ficha con el pago, el formulario y la lista de pagos;
- recepción no recibe `/ajustes/planes` y el dueño sí;
- el dueño de otro gimnasio no ve la ficha.

Sin residuos en auth. Integrada en `main` (`0822066`).

Menores sin bloquear:
- Si todos los socios están dados de baja, la lista muestra "Todavía no hay socios".
- El mensaje de búsqueda sin resultados no lleva las comillas «».
