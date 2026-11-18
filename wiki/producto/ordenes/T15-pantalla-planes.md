---
titulo: "Orden T15: Pantalla de planes del dueño"
tipo: orden
tarea: T15
hito: 2
agente: Antigravity
rama: tarea/15-pantalla-planes
zona_critica: false
estado: aprobada
depende_de: [T14]
fuentes: []
relacionadas:
  - "[[hito-2-tareas]]"
  - "[[T14-servidor-nucleo]]"
  - "[[ADR-014-identidad-visual-afiche-de-velada]]"
creado: 2026-11-18
actualizado: 2026-11-18
confianza: media
---

**Por qué existe:** El dueño tiene que poder crear y editar sus planes (Mensual, Trimestral, pases) antes de que recepción registre pagos.
**Para qué sirve:** Es la primera pantalla real con formularios. Fija el patrón de formulario que después repite la T16.
**Cómo se usa:** Pasa a `lista` cuando la [[T14-servidor-nucleo]] esté integrada. El director técnico crea la rama y las carpetas, porque el sandbox de Antigravity no puede. El fundador abre `C:\Users\juice\Minerva-tareas\15-pantalla-planes` en Antigravity y pega la orden. El director técnico corre las verificaciones, commitea y pasa la revisión de diseño. Al cerrar, `/cerrar-tarea T15`.

````
# ORDEN T15 — Pantalla de planes del dueño

AGENTE: Antigravity. ZONA CRÍTICA: no (pero no debilites las guardas).
RAMA: tarea/15-pantalla-planes (YA CREADA). CARPETA DE TRABAJO:
C:\Users\juice\Minerva-tareas\15-pantalla-planes (las carpetas nuevas
ya están creadas). Trabajá SOLO dentro de esa carpeta.

## Leé primero
AGENTS.md, DESIGN.md, PRODUCT.md, src/app/(app)/socios/page.tsx (patrón
de página), src/app/login/formulario-login.tsx (patrón de formulario con
useActionState), src/lib/planes/ y src/app/(app)/ajustes/planes/acciones.ts
(ya existen, NO los modifiques).

## Reglas de esta app (obligatorias)
- Cada page.tsx: un componente async interno que empieza con
  `await requerirRol("/ajustes")`, envuelto en
  <Suspense fallback={<EsqueletoPagina />}>. Nada que lea sesión o datos
  fuera del Suspense.
- En Next 16, `params` es una Promise: `const { id } = await params`
  DENTRO del componente que está en el Suspense.
- Datos con createSupabaseServerClient() + las funciones de
  src/lib/planes/datos.ts. Escritura SOLO con las acciones de
  acciones.ts (crearPlanAccion, editarPlanAccion.bind(null, id),
  cambiarEstadoPlanAccion.bind(null, id, false|true)).
- Formularios: componente "use client" con useActionState(acción,
  estadoFormularioInicial) de src/lib/datos/formulario.ts. Mostrá
  estado.error arriba del botón y estado.campos[campo] debajo de cada
  campo (texto text-destructive, con aria-describedby). Botón
  deshabilitado mientras isPending, texto "Guardando…".
- Solo tokens del tema y las clases titular / rotulo. Nada de colores
  sueltos. Bordes 1 px (border-border), radio del tema, sin sombras.
  Todo lo tocable de 44 px o más. Mobile-first: probá mentalmente a 360 px.
- Componentes: Button, Input y Label de src/components/ui. Para elegir
  unidad usá un <select> nativo con las mismas clases que Input (h-11,
  bg-card, border-input, rounded-md, px-3). No instales nada.
- Textos en español de Bolivia con voseo. Sin emojis.

## Qué construir
1. src/app/(app)/ajustes/page.tsx: reemplazá el estado vacío por una
   lista de secciones de ajustes. Por ahora una: "Planes", con la línea
   "Duración y precio de lo que cobrás", que lleva a /ajustes/planes
   (fila completa tocable, 56 px de alto, con chevron).
2. src/app/(app)/ajustes/planes/page.tsx: título "Planes" (titular),
   botón "Nuevo plan" (lleva a /ajustes/planes/nuevo). Lista de planes
   activos: nombre, describirDuracion(plan) y precio "200 Bs" (precio
   con titular, alineado a la derecha, tabular). Cada fila lleva a
   /ajustes/planes/[id]. Debajo, si hay, "Planes desactivados" en
   text-muted-foreground. Sin planes: EstadoVacio con "Todavía no hay
   planes. Creá el primero para poder registrar pagos."
3. src/app/(app)/ajustes/planes/formulario-plan.tsx ("use client"):
   campos nombre (Label "Nombre"), duracionCantidad (inputMode numeric) y
   duracionUnidad (select: días / meses) en una fila, precioBs
   (inputMode decimal, sufijo "Bs"). Prop opcional `plan` para editar
   (valores por defecto) y prop `accion`.
4. src/app/(app)/ajustes/planes/nuevo/page.tsx: título "Nuevo plan" y
   el formulario con crearPlanAccion.
5. src/app/(app)/ajustes/planes/[id]/page.tsx: título con el nombre del
   plan, formulario con editarPlanAccion ligada al id, y abajo un
   formulario aparte con un botón variant="outline":
   "Desactivar plan" (si activo) o "Volver a activar" (si no). Debajo del
   botón de desactivar: "Los socios que ya pagaron este plan no se ven
   afectados." Plan inexistente: notFound().
6. Un enlace "← Planes" o "← Ajustes" arriba de cada pantalla interna
   (44 px de alto).

## Archivos que podés crear o tocar
src/app/(app)/ajustes/page.tsx y todo dentro de
src/app/(app)/ajustes/planes/ EXCEPTO acciones.ts.

## PROHIBIDO
- Tocar src/lib, acciones.ts, componentes de src/components/ui,
  globals.css, proxy.ts, package.json.
- any, // @ts-ignore. Comandos git que escriban (commit, add, checkout).

## Criterios (corré los que tu sandbox permita y pegá la salida; anotá
## los que no pudiste)
1. `npm run typecheck` -> sin errores.
2. `npm run lint` -> sin errores.
3. `npm run build` -> éxito, sin errores de prerender.
4. Cada page.tsx nueva llama a requerirRol("/ajustes") dentro del Suspense.
5. `git status --short` -> solo archivos permitidos.

## Entrega (pegame esto de vuelta)
- Salida de los criterios que pudiste correr.
- Lista de archivos creados o modificados.
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````

## Cierre (2026-11-18)
**APROBADA con un ajuste menor.** Las 4 páginas llaman a `requerirRol("/ajustes")` dentro del Suspense y `params` se espera adentro; las partes pre-renderizadas de `/ajustes`, `/ajustes/planes` y `/ajustes/planes/nuevo` no contienen nada de las pantallas. Solo tokens del tema, 44 px, `<select>` nativo con las clases de Input. Decisión propia y buena: estado controlado en el formulario para no perder lo escrito si hay error. Ajuste del director técnico: los mensajes de error no estaban vinculados a su campo (`aria-describedby`, la orden lo pedía). El sandbox no pudo correr test, build ni git; los corrí yo: typecheck, lint, 88 pruebas y build. Integrada en `main` (`68fcdf6`).
