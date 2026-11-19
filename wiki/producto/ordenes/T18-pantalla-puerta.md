---
titulo: "Orden T18: Pantalla de la puerta (Hoy)"
tipo: orden
tarea: T18
hito: 3
agente: Antigravity
rama: tarea/18-pantalla-puerta
zona_critica: false
estado: aprobada
depende_de: [T17]
fuentes: []
relacionadas:
  - "[[hito-3-tareas]]"
  - "[[T17-datos-puerta-y-panel]]"
  - "[[ADR-014-identidad-visual-afiche-de-velada]]"
  - "[[vision]]"
creado: 2026-11-18
actualizado: 2026-11-18
confianza: media
---

**Por qué existe:** Es la promesa de Minerva: la recepcionista, de pie en la puerta, busca al socio y en menos de 10 segundos sabe si está al día.
**Para qué sirve:** Es la pantalla de inicio de recepción (`/hoy`) y lo primero que se muestra en las visitas.
**Cómo se usa:** Pasa a `lista` cuando la [[T17-datos-puerta-y-panel]] esté integrada. El fundador abre `C:\Users\juice\Minerva-tareas\18-pantalla-puerta` en Antigravity y pega la orden. El director técnico verifica, commitea y revisa el diseño.

````
# ORDEN T18 — Pantalla de la puerta (Hoy)

AGENTE: Antigravity. ZONA CRÍTICA: no (pero no debilites las guardas).
RAMA: tarea/18-pantalla-puerta (YA CREADA). CARPETA DE TRABAJO:
C:\Users\juice\Minerva-tareas\18-pantalla-puerta (las carpetas nuevas
ya están creadas). Trabajá SOLO dentro de esa carpeta.

## Leé primero
AGENTS.md, DESIGN.md, PRODUCT.md, src/app/(app)/socios/page.tsx y
src/app/(app)/socios/[id]/page.tsx (patrón visual de la T16: copialo),
src/lib/socios/puerta.ts (tipo SocioPuerta) y
src/app/api/socios/buscar/route.ts (ya existen, NO los modifiques).

## Para quién es
La recepcionista, de pie, con el celular en una mano, con gente
esperando. Tiene que escribir 3 letras y ver el estado sin otro toque.
Cada segundo cuenta: nada de animaciones largas ni pasos extra.

## Reglas de esta app (obligatorias)
- src/app/(app)/hoy/page.tsx: componente async interno que empieza con
  `await requerirRol("/hoy")`, dentro de
  <Suspense fallback={<EsqueletoPagina />}>. Nada de sesión ni datos
  fuera del Suspense.
- Solo tokens del tema y las clases titular / rotulo. Tono -> color:
  ok text-estado-ok, aviso text-estado-aviso, vencido text-destructive,
  neutro text-muted-foreground. El estado SIEMPRE escrito, nunca solo color.
- Bordes de 1 px, sin sombras de tarjeta, sin grano ni Trazo. 44 px
  mínimo en lo tocable. Mobile-first a 360 px.
- Español de Bolivia con voseo, sin emojis. No instales nada.

## Qué construir
1. src/app/(app)/hoy/page.tsx: título "Hoy" (titular). Debajo, el
   componente BuscadorPuerta.
2. src/app/(app)/hoy/buscador-puerta.tsx ("use client"):
   - Input type="search" grande (h-14, text-lg), autoFocus,
     placeholder "Nombre o CI del socio", aria-label "Buscar socio",
     autoComplete off, enterKeyHint "search".
   - Busca mientras se escribe: espera 200 ms sin teclear (debounce) y
     hace fetch(`/api/socios/buscar?q=${encodeURIComponent(q)}`,
     { cache: "no-store", signal }). Cancelá el pedido anterior con
     AbortController cuando llega una tecla nueva, para que una
     respuesta vieja nunca pise a una nueva.
   - Menos de 2 letras: muestra la ayuda "Escribí al menos 2 letras del
     nombre o el CI." en text-muted-foreground.
   - Mientras busca: no borres los resultados anteriores; mostrá
     "Buscando…" chico (rotulo) al lado del campo, con aria-live="polite".
   - Resultados: lista de tarjetas (borde 1 px, radio del tema), una por
     socio, toda la tarjeta tocable, min-h-20, lleva a /socios/[id]:
     - nombre en font-semibold text-lg;
     - a la derecha, la etiqueta del estado en titular text-3xl con su
       tono (es lo que se tiene que ver desde lejos);
     - debajo del nombre, el detalle y, si tiene, "CI 1234567".
   - Si hay un solo resultado, mostralo más grande: etiqueta en titular
     text-5xl y un botón "Registrar pago" (size lg) que lleva a
     /socios/[id]/pago (si está Vencido o Vence pronto el botón es el
     principal; si está Al día, variant="outline").
   - Sin resultados: "No encontramos a «q». Probá con el CI o con otra
     parte del nombre." y un enlace "Registrar socio nuevo" a /socios/nuevo.
   - Error de red o 500: "No pudimos buscar. Revisá la conexión." con
     role="alert". 401: window.location.assign("/login").
   - Tecla Escape o el botón "Limpiar" (44 px, solo si hay texto) vacían
     el campo y le devuelven el foco.
   - Región de resultados con aria-live="polite" y un texto para
     lectores: "N socios encontrados".
3. El estado del socio no se calcula en el cliente: viene listo en
   SocioPuerta (etiqueta, detalle, tono).

## Además: lista de socios dinámica (src/app/(app)/socios/page.tsx)
Pedido del fundador: ver primero a los que vencen antes, filtrar por
estado y ver el plan de cada uno.
- Fila de filtros arriba de la lista, como enlaces con la URL (?filtro=),
  en una sola fila con scroll horizontal en el celular: "Todos", "Deben",
  "Vencen pronto", "Al día" y "Sin pago", cada uno con su cantidad
  (contarSocios). El activo en bg-foreground text-background, los demás
  con borde de 1 px; 44 px de alto; aria-current="page" en el activo.
- Selector de orden (enlaces o <select> en un <form method="get">):
  "Vencen primero" (por defecto) y "Por nombre". Conservá q, filtro e
  incluirInactivos al cambiar cualquier cosa.
- Llamá a buscarSocios({ q, incluirInactivos, filtro, orden, hoy }).
- En cada fila, debajo del nombre: "<planActual> · <detalle>" (si no
  tiene plan, solo el detalle).
- Lista vacía con filtro: "No hay socios en «<filtro>»."

## Archivos que podés crear o tocar
src/app/(app)/hoy/page.tsx, src/app/(app)/hoy/buscador-puerta.tsx y
src/app/(app)/socios/page.tsx (más componentes nuevos dentro de
src/app/(app)/socios/ si los necesitás).

## PROHIBIDO
- Tocar src/lib, src/app/api, src/components/ui, globals.css, proxy.ts,
  package.json u otras páginas.
- any, // @ts-ignore. Comandos git que escriban.

## Criterios (corré los que tu sandbox permita y pegá la salida; anotá
## los que no pudiste)
1. `npx tsc --noEmit --incremental false` -> sin errores.
2. `npm run lint` -> sin errores.
3. `npm run build` -> éxito (si el sandbox lo bloquea, anotalo).
4. hoy/page.tsx llama a requerirRol("/hoy") dentro del Suspense y
   socios/page.tsx sigue llamando a requerirRol("/socios") dentro del Suspense.

## Entrega (pegame esto de vuelta)
- Salida de los criterios que pudiste correr.
- Lista de archivos creados o modificados.
- Cómo evitaste que una respuesta vieja pise a una nueva.
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````

## Cierre (2026-11-19)
**APROBADA con ajustes menores.** La búsqueda mientras se escribe cancela el pedido anterior con `AbortController`, vuelve a revisar después de cada espera y no borra los resultados mientras busca. La lista de socios tiene filtros con su cantidad, orden por enlaces que conservan la búsqueda, y el plan en cada fila. Las partes pre-renderizadas de `/hoy` y `/socios` no tienen contenido. Ajustes del director técnico: `router.replace("/login")` en vez de `window.location.assign` (aviso del lint), "Buscando…" y las comillas «» en el mensaje sin resultados.

Verificado contra el servidor de producción con una prueba de humo temporal:
- `/hoy` responde;
- la lista sale en el orden correcto: debe, vence pronto, al día, sin pago;
- los filtros "Deben" y "Sin pago" funcionan;
- se ve el plan en cada fila;
- la API devuelve "Vence pronto".

Typecheck, lint sin avisos, 91 pruebas y build. Integrada en `main` (`0b9e764`).

**Medición de velocidad** (servidor en la PC del fundador):
- búsqueda con sesión: unos 0,6 s (la primera, 1 s);
- `/socios`: unos 0,6 s;
- una consulta a Supabase: unos 0,4 s.

La demora es la ida y vuelta de internet entre Santa Cruz y São Paulo, multiplicada por las consultas de cada pedido (el proxy valida la sesión, después el contexto y después los datos). Con el servidor en la misma región que la base baja a milisegundos: ver hosting en [[hito-3-tareas]].
