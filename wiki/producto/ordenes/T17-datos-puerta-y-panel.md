---
titulo: "Orden T17: Búsqueda sin acentos, búsqueda de la puerta y datos del panel"
tipo: orden
tarea: T17
hito: 3
agente: Codex
rama: tarea/17-datos-puerta-y-panel
zona_critica: true
estado: aprobada
depende_de: [T16]
fuentes: []
relacionadas:
  - "[[hito-3-tareas]]"
  - "[[T14-servidor-nucleo]]"
  - "[[T18-pantalla-puerta]]"
  - "[[T19-panel-dueno]]"
  - "[[plan-construccion]]"
creado: 2026-11-18
actualizado: 2026-11-18
confianza: media
---

**Por qué existe:** El Hito 3 necesita tres cosas:
- una búsqueda que ignore los acentos ("maria" tiene que encontrar a "María");
- una forma de buscar mientras se escribe, para la puerta;
- los números del panel del dueño.

**Para qué sirve:** Deja la base y el servidor listos para que Antigravity dibuje la pantalla de la puerta ([[T18-pantalla-puerta]]) y el panel del dueño ([[T19-panel-dueno]]).

**Cómo se usa:** El fundador la lanza con Codex (comando al final). **Lanzarla autoriza a Codex a aplicar su migración en `minerva-dev`.** Al cerrar, `/cerrar-tarea T17`.

> **Decisión al escribirla:**
> - Los ingresos del mes salen de una función de base que solo responde al dueño. Cumple el "403 para recepción" del plan sin abrir una API.
> - La búsqueda de la puerta sí es una ruta GET (`/api/socios/buscar`), porque busca mientras se escribe y una acción de servidor no sirve para eso.

````
# ORDEN T17 — Búsqueda sin acentos, búsqueda de la puerta y datos del panel

AGENTE: Codex. ZONA CRÍTICA: sí (migración, permisos). Pruebas obligatorias.
RAMA: tarea/17-datos-puerta-y-panel (YA CREADA por el director técnico)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\17-datos-puerta-y-panel
(ya tiene .env.local y node_modules). No toques otras carpetas.
Leé AGENTS.md, las migraciones de supabase/migrations/, src/lib/socios/,
src/lib/datos/, src/lib/auth/contexto.ts y src/lib/vigencia/ primero.
En PowerShell usá npm.cmd y npx.cmd. Poca RAM: un comando pesado a la vez.

## Codificación y estilo (obligatorio)
- Creá y editá archivos SOLO con apply_patch. Nunca escribas archivos
  desde PowerShell. Excepción: database.types.ts lo escribe db:types.
- UNA instrucción por línea. Nada de varias sentencias encadenadas en
  una línea ni funciones de una sola línea larga: el código lo leen
  otros agentes.

## 1. Migración nueva: <timestamp>_busqueda_y_panel.sql
- `create extension if not exists unaccent with schema extensions;`
- Función private.sin_acentos(p_texto text) returns text, immutable,
  parallel safe, set search_path = '':
  lower(extensions.unaccent('extensions.unaccent'::regdictionary, p_texto)).
  grant execute a authenticated (la usa la columna generada).
- socios: columna nombre_busqueda text generated always as
  (private.sin_acentos(nombre_completo)) stored. Índice
  (tenant_id, nombre_busqueda). NO se agrega a los grants de insert/update.
- Función public.resumen_panel(p_tenant_id uuid, p_hoy date default null)
  returns table (hoy date, ingresos_mes_bs numeric, pagos_mes integer,
  ingresos_mes_anterior_bs numeric, socios_activos integer,
  vencidos integer, vencen_semana integer)
  language plpgsql stable, SECURITY INVOKER (las lecturas pasan por RLS),
  set search_path = '':
  - Si private.rol_en_tenant(p_tenant_id) is distinct from 'dueno' ->
    raise exception 'permiso' using errcode = 'P0001'.
  - hoy = coalesce(p_hoy, public.hoy_la_paz()).
  - Mes = mes calendario de hoy en America/La_Paz: un pago cuenta si
    (paid_at at time zone 'America/La_Paz')::date cae entre el día 1 de
    ese mes y hoy (inclusive). Mes anterior: el mes calendario completo
    anterior.
  - ingresos_* = coalesce(sum(monto_bs), 0) de ese tenant.
  - socios_activos: estado = 'activo'.
  - vencidos: activos con fecha_vencimiento_actual < hoy.
  - vencen_semana: activos con fecha_vencimiento_actual entre hoy y hoy + 7.
  - revoke de public y anon; grant execute a authenticated.
- socios: columna plan_actual_id uuid null, con FK compuesta
  (plan_actual_id, tenant_id) -> planes(id, tenant_id) SIN ON DELETE.
  NO va en los grants de insert/update (solo la escribe registrar_pago).
  Rellenala para los socios existentes con el plan de su último pago
  (paid_at más nuevo).
- create or replace public.registrar_pago (mismo cuerpo de la migración
  20261118153000_validar_null_nucleo.sql, sin cambiar nada más) para que
  el update del socio también ponga plan_actual_id = el plan del pago.
  Verificá que los grants de la función sigan iguales.
- Aplicala con `npx.cmd --yes supabase db push --db-url` y el valor de
  SUPABASE_DB_URL de .env.local (NO lo imprimas). No edites migraciones
  aplicadas: si hay que corregir, creá otra. Después `npm.cmd run db:types`.

## 2. Búsqueda sin acentos: src/lib/socios/
- esquemas.ts: export function sinAcentos(texto: string): string ->
  texto.normalize("NFD"), quitar \p{Diacritic}, toLowerCase(). Debe dar
  lo mismo que private.sin_acentos para letras del español (á é í ó ú ü ñ).
  OJO: la ñ en Postgres unaccent pasa a "n"; hacé lo mismo.
- datos.ts: buscarSocios mantiene su firma, pero filtra con
  nombre_busqueda.ilike.%<sinAcentos(q) limpio>% o documento.ilike.<q>%.
- NO cambies las firmas existentes de src/lib/socios ni de las acciones
  (solo se AGREGAN campos y opciones).

## 2b. Lista de socios dinámica (pedido del fundador)
- SocioResumen suma planActual: string | null (nombre del plan, por la
  relación plan_actual_id). Lo devuelven buscarSocios y obtenerSocio.
- buscarSocios suma dos opciones:
  filtro?: "todos" | "deben" | "vencen_pronto" | "al_dia" | "sin_pago"
  (por defecto "todos") y hoy?: FechaISO (obligatorio si el filtro no es
  "todos"). Reglas, iguales a describirEstado: deben = vencimiento < hoy;
  vencen_pronto = entre hoy y hoy + 7; al_dia = > hoy + 7; sin_pago = null.
  orden?: "vencimiento" | "nombre" (por defecto "vencimiento": el que
  vence primero arriba, los sin pago al final, y a igual fecha por nombre).
- contarSocios(supabase, { hoy, incluirInactivos? }):
  Promise<Resultado<Record<"todos" | "deben" | "vencen_pronto" | "al_dia" | "sin_pago", number>>>
  para mostrar la cantidad en cada filtro. Con una sola consulta que
  traiga solo fecha_vencimiento_actual de los socios y cuente en el
  servidor (un gimnasio tiene cientos, no miles).

## 3. Búsqueda de la puerta: GET /api/socios/buscar?q=texto
Archivo src/app/api/socios/buscar/route.ts:
- Lee la sesión con getContexto() de src/lib/auth/contexto.ts. Sin
  sesión -> 401 { error: "sesion" }; sin membresía -> 403 { error: "permiso" }.
  (No uses requerirContexto: redirige y esto es una API.)
- q con trim; menos de 2 caracteres -> 200 { socios: [] }.
- buscarSocios({ q, limite: 8 }) (solo activos). Error -> 500 { error: "servicio" }.
- Respuesta 200 { socios: SocioPuerta[] } con
  export type SocioPuerta = { id: string; nombreCompleto: string;
    documento: string | null; etiqueta: string; detalle: string; tono: TonoEstado }
  (etiqueta, detalle y tono con describirEstado(hoyEnLaPaz(new Date()), fechaVencimiento)).
  Exportá el tipo desde src/lib/socios/puerta.ts (con una función pura
  aSocioPuerta(socio, hoy) que lo arma), NO desde route.ts.
- Cabecera Cache-Control: no-store.

## 4. Datos del panel: src/lib/panel/datos.ts
  export type ResumenPanel = { hoy: string; ingresosMesBs: number; pagosMes: number;
    ingresosMesAnteriorBs: number; sociosActivos: number; vencidos: number; vencenSemana: number };
  export type SocioAlerta = { id: string; nombreCompleto: string; telefono: string;
    fechaVencimiento: string; etiqueta: string; detalle: string; tono: TonoEstado };
- obtenerResumen(supabase, tenantId): Promise<Resultado<ResumenPanel>>
  con rpc("resumen_panel"). Error 'permiso' -> permiso; otro -> servicio.
- listarVencidos(supabase, { hoy, limite = 30 }): Promise<Resultado<SocioAlerta[]>>
  -> activos con vencimiento < hoy, el más reciente primero (son los que
  todavía se pueden recuperar).
- listarPorVencer(supabase, { hoy, dias = 7 }): Promise<Resultado<SocioAlerta[]>>
  -> activos con vencimiento entre hoy y hoy + dias, el más próximo primero.
- etiqueta, detalle y tono con describirEstado. Mismo patrón de módulos de
  datos que src/lib/socios/datos.ts (cliente por parámetro, sin "server-only").

## Pruebas
- Unitarias: sinAcentos (á é í ó ú ü ñ, mayúsculas, texto sin acentos),
  aSocioPuerta, mapeo de errores de obtenerResumen con cliente simulado.
- Integración (tests/integration/puerta-panel.test.ts, con createFixture(),
  prefijo "t17-" y limpieza):
  1. buscarSocios: "maria" encuentra "María", "JOSE" encuentra "José",
     "peña" y "pena" encuentran "Peña"; el socio de B no aparece.
  2. nombre_busqueda no se puede escribir directo (error) y se actualiza
     al editar nombre_completo.
  3. resumen_panel desde recepción -> 'permiso'; desde el dueño de A con
     p_tenant_id de B -> 'permiso'.
  4. resumen_panel del dueño con p_hoy = '2026-11-30' y pagos insertados
     con admin: uno en paid_at '2026-12-01T02:00:00Z' (= 30/11 22:00 en
     La Paz) cuenta en noviembre; uno en '2026-11-01T03:00:00Z' (= 31/10
     23:00 en La Paz) cuenta en el mes anterior; uno en
     '2026-11-15T15:00:00Z' cuenta en noviembre. Verificá ingresos,
     pagos_mes, socios_activos, vencidos y vencen_semana con socios
     armados para cada caso (incluí un inactivo vencido que NO cuenta).
  5. listarVencidos y listarPorVencer devuelven los socios correctos y en
     el orden pedido.
  6. registrar_pago deja plan_actual_id en el socio; buscarSocios devuelve
     planActual; un socio no puede escribir plan_actual_id directo.
  7. buscarSocios con cada filtro y los dos órdenes, y contarSocios, con
     socios armados para cada estado (incluido el borde de 7 días).

## Archivos que podés crear o tocar
supabase/migrations/<nueva>.sql, src/lib/supabase/database.types.ts
(generado), src/lib/socios/esquemas.ts, src/lib/socios/datos.ts,
src/lib/socios/puerta.ts, src/lib/panel/*, src/app/api/socios/buscar/route.ts,
sus pruebas *.test.ts y tests/integration/puerta-panel.test.ts.

## PROHIBIDO
- Migraciones existentes, páginas, componentes, src/lib/auth, acciones.ts,
  proxy.ts, package.json.
- La service role fuera de las pruebas. any, // @ts-ignore. Push o merge.

## Criterios de aceptación (corré cada uno y pegá la salida literal)
1. db push -> aplicada. 2. `npm.cmd run db:types` -> con nombre_busqueda
   y resumen_panel.
3. `npm.cmd run typecheck` -> sin errores.
4. `npm.cmd run lint` -> sin errores.
5. `npm.cmd run test` -> pasan todos.
6. `npm.cmd run test:integration` -> pasan todos, dos veces seguidas.
7. `npm.cmd run build` -> éxito, con la ruta /api/socios/buscar.
8. Codificación:
   `node -e "const fs=require('fs');const {execSync}=require('child_process');const fl=execSync('git ls-files -m -o --exclude-standard',{encoding:'utf8'}).split(/\r?\n/).filter(f=>f&&/\.(ts|tsx|md|json|sql)$/.test(f));const malos=fl.filter(f=>{const t=fs.readFileSync(f,'utf8').replace(/https?:\/\/\S+/g,'');return t.includes('\uFFFD')||/[a-zA-Z]\?[a-z]/.test(t.replace(/\?\?|\?\.|\? /g,''))});console.log(malos.length?'MAL: '+malos.join(', '):'OK: '+fl.length+' archivos')"`
   -> OK.
9. Sin residuos: con admin, 0 socios o planes "t17-" y la cantidad de
   usuarios de auth igual que antes de empezar (contalos al inicio).
10. `git status --short` -> solo archivos permitidos.

## Git
Si tu sandbox no te deja escribir en .git, dejá todo sin commitear y
anotalo. El director técnico commitea.

## Entrega (pegame esto de vuelta)
- Salida literal de los criterios 1 a 10.
- El SQL completo de la migración.
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````

## Comando para lanzarla (PowerShell)
```powershell
Get-Content -Raw -Encoding utf8 "C:\Users\juice\Minerva-tareas\prompts\T17.txt" | codex exec -C "C:\Users\juice\Minerva-tareas\17-datos-puerta-y-panel" -s workspace-write -c sandbox_workspace_write.network_access=true --add-dir "C:\Users\juice\AppData\Local\npm-cache" --add-dir "C:\Users\juice\.supabase" -
```

## Cierre (2026-11-18)
**APROBADA con un ajuste del director técnico.** Revisé el SQL (`unaccent` con un envoltorio inmutable, `nombre_busqueda` generada, `plan_actual_id` relleno desde el último pago, `registrar_pago` sin otros cambios, y `resumen_panel` con RLS que solo responde al dueño) y el código. Esta vez respetó una instrucción por línea. 91 pruebas, 71 de integración, build y 0 residuos en auth.

Ajuste: el proxy de la T07 mandaba al login cualquier ruta sin sesión, `/api/` incluida. La búsqueda de la puerta habría recibido el HTML del login en vez del 401. Ahora las rutas `/api/` renuevan la sesión sin redirigir, con una prueba nueva.

Verificado contra el servidor de producción:
- sin sesión responde 401;
- con sesión, "maria pena" encuentra a "María Peña";
- el dueño de otro gimnasio no la ve.

En esta PC, el login y la API responden en 0,01 a 0,03 s en modo producción. Integrada en `main` (`865c846`).
