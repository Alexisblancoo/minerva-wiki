---
titulo: "Orden T19: Panel del dueño"
tipo: orden
tarea: T19
hito: 3
agente: Antigravity
rama: tarea/19-panel-dueno
zona_critica: false
estado: aprobada
depende_de: [T17, T18]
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

**Por qué existe:** "El dueño sabe en 10 segundos quién le debe" es lo que vende Minerva.
**Para qué sirve:** Es la pantalla de inicio del dueño (`/panel`): ingresos del mes, quién debe y quién vence esta semana.
**Cómo se usa:** Pasa a `lista` cuando la [[T18-pantalla-puerta]] esté integrada. Se lanza en Antigravity en `C:\Users\juice\Minerva-tareas\19-panel-dueno`. Al cerrar, verificación del Hito 3 y salida a las visitas.

````
# ORDEN T19 — Panel del dueño

AGENTE: Antigravity. ZONA CRÍTICA: no (pero no debilites las guardas).
RAMA: tarea/19-panel-dueno (YA CREADA). CARPETA DE TRABAJO:
C:\Users\juice\Minerva-tareas\19-panel-dueno. Trabajá SOLO ahí.

## Leé primero
AGENTS.md, DESIGN.md, PRODUCT.md, src/app/(app)/socios/[id]/page.tsx y
src/app/(app)/hoy/ (patrón visual: copialo), src/lib/panel/datos.ts
(obtenerResumen, listarVencidos, listarPorVencer; ya existen, NO los
modifiques).

## Para quién es
El dueño del gimnasio, en el celular, entre clase y clase. Abre la app y
en 10 segundos sabe cuánto entró este mes y a quién tiene que cobrarle.

## Reglas de esta app (obligatorias)
- src/app/(app)/panel/page.tsx: componente async interno que empieza con
  `const contexto = await requerirRol("/panel")`, dentro de
  <Suspense fallback={<EsqueletoPagina />}>. Datos con
  createSupabaseServerClient(): obtenerResumen(supabase, contexto.tenantId),
  y después, con resumen.hoy, listarVencidos y listarPorVencer en
  paralelo (Promise.all).
- Solo tokens y las clases titular / rotulo; bordes de 1 px; sin sombras;
  sin grano ni Trazo. 44 px mínimo en lo tocable. Mobile-first a 360 px.
- Estado siempre escrito; tono -> color como en la T18.
- Montos: "1.250 Bs" (miles con punto, sin decimales si son ,00; con
  coma decimal si los tiene: "1.250,50 Bs"). Usá Intl.NumberFormat("es-BO").
- Español de Bolivia con voseo, sin emojis. No instales nada.

## Qué construir (de arriba hacia abajo)
1. Título: el mes en curso, "Noviembre" (titular), calculado desde
   resumen.hoy, con el rotulo "Ingresos del mes" arriba del número.
2. El número grande: ingresosMesBs en titular (text-[clamp(3.5rem,16vw,6rem)]),
   y debajo en text-muted-foreground: "N pagos · el mes pasado: X Bs".
3. Una fila de dos cifras (grid 2 columnas, borde 1 px, divididas):
   "Deben" = vencidos (titular text-4xl, text-destructive si > 0) y
   "Vencen esta semana" = vencenSemana (text-estado-aviso si > 0).
   Cada cifra es un enlace ancla a su lista de abajo (#deben, #vencen).
4. Sección id="deben": h2 "Deben" (titular text-2xl) y la lista de
   listarVencidos: nombre (font-semibold), a la derecha la etiqueta con
   su tono (rotulo), debajo el detalle. Cada fila lleva a /socios/[id]
   (min-h-16). Además, un botón chico "Llamar" (enlace tel:, 44 px,
   variant="outline", aria-label "Llamar a <nombre>") a la derecha de
   cada fila, separado del enlace a la ficha. Vacía: "Nadie debe. Buen mes."
5. Sección id="vencen": h2 "Vencen esta semana", misma fila. Vacía:
   "Nadie vence en los próximos 7 días."
6. Al final, en text-muted-foreground: "Activos: N socios".
7. Si obtenerResumen falla: "No pudimos cargar el panel. Probá de
   nuevo." con role="alert" (sin romper la página).

## Archivos que podés crear o tocar
src/app/(app)/panel/page.tsx y, si lo necesitás, componentes nuevos
dentro de src/app/(app)/panel/.

## PROHIBIDO
- Tocar src/lib, src/components/ui, globals.css, proxy.ts, package.json
  u otras páginas.
- any, // @ts-ignore. Comandos git que escriban.

## Criterios (corré los que tu sandbox permita y pegá la salida; anotá
## los que no pudiste)
1. `npx tsc --noEmit --incremental false` -> sin errores.
2. `npm run lint` -> sin errores.
3. `npm run build` -> éxito (si el sandbox lo bloquea, anotalo).
4. panel/page.tsx llama a requerirRol("/panel") dentro del Suspense.

## Entrega (pegame esto de vuelta)
- Salida de los criterios que pudiste correr.
- Lista de archivos creados o modificados.
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````

## Cierre (2026-11-19)
**APROBADA con ajustes menores.** El panel llama a `requerirRol("/panel")` dentro del Suspense, pide las dos listas en paralelo, el botón "Llamar" va separado del enlace a la ficha y, si falla, muestra el error sin romper la página. Ajustes del director técnico: "1 pago" en singular, y las pruebas de rutas de la T11 buscan ahora "Ingresos del mes" (el título pasó a ser el mes). El formato `es-BO` escribe "1250 Bs" sin punto en los miles de 4 cifras, que es la norma de la RAE; se dejó así.

Verificado contra el servidor de producción:
- las 13 pruebas de rutas;
- una prueba de humo temporal: el dueño ve "1250,50 Bs", "1 pago", quién debe, quién vence, el enlace `tel:` y "Activos: 2 socios";
- recepción no recibe ni el título ni los montos.

Typecheck, lint, 91 pruebas, build y 0 residuos. Integrada en `main` (`ba34585`).
