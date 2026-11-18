---
titulo: "Orden T14: Capa de servidor de socios, planes y pagos"
tipo: orden
tarea: T14
hito: 2
agente: Codex
rama: tarea/14-servidor-nucleo
zona_critica: true
estado: aprobada
depende_de: [T13]
fuentes: []
relacionadas:
  - "[[hito-2-tareas]]"
  - "[[T13-tablas-nucleo]]"
  - "[[T15-pantalla-planes]]"
  - "[[T16-pantallas-socios-pagos]]"
  - "[[ADR-015-pagos-por-funcion-de-base]]"
creado: 2026-11-18
actualizado: 2026-11-18
confianza: media
---

**Por qué existe:** Las pantallas del Hito 2 (T15 y T16) necesitan validación con Zod, funciones de datos y acciones de servidor con nombres fijos, para que Antigravity solo dibuje.
**Para qué sirve:** Concentra la lógica y los permisos en código probado. Además carga datos creíbles en el gimnasio de demostración para las visitas.
**Cómo se usa:** Pasa a `lista` cuando la [[T13-tablas-nucleo]] esté integrada en `main`. El director técnico crea el worktree desde ese `main`. El fundador la lanza con Codex (comando al final). Al cerrar, `/cerrar-tarea T14`.

> **Decisión al escribirla:** acciones de servidor en vez de `POST /api/pagos`. El plan pedía una API con `403`; la acción con `requerirRol` más RLS y `registrar_pago` cumple lo mismo con una superficie menos. El criterio del Hito 2 queda: recepción no puede crear planes (la acción la redirige y la base rechaza la escritura).

````
# ORDEN T14 — Capa de servidor de socios, planes y pagos

AGENTE: Codex. ZONA CRÍTICA: sí (pagos y permisos). Pruebas obligatorias.
RAMA: tarea/14-servidor-nucleo (YA CREADA por el director técnico)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\14-servidor-nucleo
(ya tiene .env.local y node_modules). No toques otras carpetas.
Leé AGENTS.md, la última migración de supabase/migrations/,
src/lib/auth/ (contexto.ts, contexto-datos.ts, acciones.ts) y
src/lib/vigencia/ primero. En PowerShell usá npm.cmd y npx.cmd.
Poca RAM: un comando pesado a la vez.

## Codificación (obligatorio)
Creá y editá archivos SOLO con apply_patch. Nunca escribas archivos
desde PowerShell. El criterio 7 lo verifica.

## Contexto (decidido, no lo cambies)
- Tablas planes, socios y pagos con RLS; pagos solo con la función
  registrar_pago(p_socio_id, p_plan_id, p_metodo, p_monto_bs), que
  lanza 'socio_no_encontrado', 'plan_no_valido', 'metodo_no_valido' o
  'monto_no_valido'. NO hay migraciones en esta tarea.
- Patrón existente: los módulos de datos reciben el cliente
  (SupabaseClient<Database>) por parámetro y NO importan "server-only"
  (así se prueban), como src/lib/auth/contexto-datos.ts. Las acciones
  de servidor ("use server") usan createSupabaseServerClient() y
  requerirRol() de src/lib/auth/contexto.ts.
- Un archivo "use server" solo puede exportar funciones async: los
  tipos y el estado inicial van en otro archivo.

## 1. Tipos comunes: src/lib/datos/resultado.ts
  export type ErrorDatos = "validacion" | "permiso" | "no_encontrado" | "duplicado" | "servicio";
  export type Resultado<T> =
    | { ok: true; datos: T }
    | { ok: false; error: ErrorDatos; campos?: Partial<Record<string, string>> };
`campos` lleva el mensaje para el usuario por campo (español de Bolivia, voseo).

## 2. Formularios: src/lib/datos/formulario.ts
  export type EstadoFormulario = { error: string | null; campos: Partial<Record<string, string>> };
  export const estadoFormularioInicial: EstadoFormulario = { error: null, campos: {} };
  export function aEstadoFormulario(r: Resultado<unknown>): EstadoFormulario
Mensajes generales: validacion "Revisá los datos marcados.", permiso
"No tenés permiso para hacer esto.", no_encontrado "No lo encontramos.",
duplicado "Ya existe.", servicio "No pudimos guardar. Probá de nuevo."

## 3. Socios: src/lib/socios/
- esquemas.ts (Zod):
  - normalizarTelefono(texto): quita espacios, guiones, puntos y
    paréntesis. 8 dígitos que empiezan con 6 o 7 -> "+591" + dígitos.
    "591" + 8 dígitos -> "+591...". "+" seguido de 8 a 15 dígitos
    (primero 1-9) -> igual. Otro caso -> error "Escribí un celular de 8
    dígitos (ej. 70012345) o con código de país (+591...)."
  - esquemaSocio: nombreCompleto (trim, 1 a 120, "Escribí el nombre."),
    telefono (normalizarTelefono), documento (trim; vacío -> null;
    máx. 20).
  - esquemaBusqueda: q (trim, máx. 60). limpiarBusqueda(q): deja solo
    letras (\p{L}), dígitos, espacios, punto, guion y apóstrofo, y
    colapsa espacios. Es OBLIGATORIO antes de armar el filtro .or() de
    PostgREST: comas y paréntesis romperían o inyectarían el filtro.
- estado.ts (puro, sin base):
  export type TonoEstado = "ok" | "aviso" | "vencido" | "neutro";
  export function describirEstado(hoy: FechaISO, vencimiento: FechaISO | null):
    { etiqueta: "Al día" | "Vence pronto" | "Vencido" | "Sin pago"; detalle: string; tono: TonoEstado }
  Usa estadoDelSocio de src/lib/vigencia. Reglas: sin vencimiento ->
  "Sin pago" / "Todavía no registró pagos" / neutro. Al día con 0 días
  -> "Vence pronto" / "Vence hoy" / aviso. 1 a 7 días -> "Vence pronto" /
  "Vence en N días (DD/MM)" (singular "1 día") / aviso. Más de 7 ->
  "Al día" / "Vence el DD/MM" / ok. Vencido -> "Vencido" / "Venció hace
  N días" (singular) / vencido.
- datos.ts:
  export type SocioResumen = { id: string; nombreCompleto: string; telefono: string;
    documento: string | null; estado: "activo" | "inactivo"; fechaVencimiento: string | null };
  export type PagoDeSocio = { id: string; paidAt: string; montoBs: number; metodo: string;
    fechaInicio: string; fechaVencimiento: string; planNombre: string };
  export type SocioDetalle = SocioResumen & { pagos: PagoDeSocio[] };  // últimos 20, el más nuevo primero
  - buscarSocios(supabase, { q?: string; incluirInactivos?: boolean; limite?: number }):
    Promise<Resultado<SocioResumen[]>>. Sin q: los activos por nombre
    (límite por defecto 50). Con q: nombre_completo ilike %q% o
    documento ilike q%, con limpiarBusqueda y escapando % y _.
  - obtenerSocio(supabase, id): Promise<Resultado<SocioDetalle>> (id no
    uuid -> no_encontrado).
  - crearSocio(supabase, tenantId, entrada: unknown): Promise<Resultado<{ id: string }>>.
    CI repetido (23505) -> duplicado con campos.documento "Ya hay un
    socio con ese CI."
  - editarSocio(supabase, id, entrada: unknown): Promise<Resultado<{ id: string }>>.
  - cambiarEstadoSocio(supabase, id, estado: "activo" | "inactivo"): Promise<Resultado<{ id: string }>>.
  - 0 filas afectadas en un update -> no_encontrado. Error 42501 -> permiso.
    Cualquier otro error -> servicio, sin filtrar el mensaje de la base.

## 4. Planes: src/lib/planes/
- esquemas.ts: esquemaPlan: nombre (trim, 1 a 60), duracionUnidad
  ("dias" | "meses"), duracionCantidad (entero 1 a 366, acepta texto
  numérico del formulario), precioBs (acepta "150", "150.5" y "150,50";
  >= 0; máx. 2 decimales; máx. 99999999.99).
- datos.ts:
  export type Plan = { id: string; nombre: string; duracionUnidad: "dias" | "meses";
    duracionCantidad: number; precioBs: number; activo: boolean };
  - listarPlanes(supabase, { soloActivos?: boolean }): Promise<Resultado<Plan[]>> (por nombre).
  - crearPlan(supabase, tenantId, entrada: unknown): Promise<Resultado<{ id: string }>>.
    Nombre repetido -> duplicado, campos.nombre "Ya hay un plan con ese nombre."
  - editarPlan(supabase, id, entrada: unknown): Promise<Resultado<{ id: string }>>.
  - cambiarEstadoPlan(supabase, id, activo: boolean): Promise<Resultado<{ id: string }>>.
  - describirDuracion(p: Pick<Plan, "duracionUnidad" | "duracionCantidad">): string
    -> "1 mes", "3 meses", "1 día", "7 días".
  - Escritura rechazada por RLS (error 42501 o 0 filas) -> permiso si
    hay error 42501, no_encontrado si son 0 filas.

## 5. Pagos: src/lib/pagos/
- esquemas.ts: esquemaPago: socioId (uuid), planId (uuid, "Elegí un
  plan."), metodo ("efectivo" | "qr" | "transferencia" | "otro",
  "Elegí cómo pagó."), montoBs (opcional; mismo formato que precioBs;
  vacío -> undefined).
  export const METODOS_PAGO: readonly { valor: ...; etiqueta: string }[]
  -> Efectivo, QR, Transferencia, Otro.
- datos.ts:
  export type PagoRegistrado = { id: string; fechaInicio: string; fechaVencimiento: string; montoBs: number };
  export type PagoResumen = { id: string; paidAt: string; montoBs: number; metodo: string;
    socioId: string; socioNombre: string; planNombre: string };
  - registrarPago(supabase, entrada: unknown): Promise<Resultado<PagoRegistrado>>
    con supabase.rpc("registrar_pago", ...). Errores: socio_no_encontrado
    -> no_encontrado; plan_no_valido -> validacion + campos.planId "Ese
    plan no está disponible."; metodo_no_valido -> validacion +
    campos.metodo; monto_no_valido -> validacion + campos.montoBs "El
    monto no puede ser negativo."; otro -> servicio.
  - listarPagos(supabase, { limite?: number }): Promise<Resultado<PagoResumen[]>>
    (por defecto 50, el más nuevo primero).

## 6. Acciones de servidor (firmas EXACTAS, las usan T15 y T16)
src/app/(app)/socios/acciones.ts ("use server"; todas empiezan con
await requerirRol("/socios")):
  crearSocioAccion(prev: EstadoFormulario, formData: FormData): Promise<EstadoFormulario>
    -> si sale bien, redirect(`/socios/${id}`).
  editarSocioAccion(socioId: string, prev: EstadoFormulario, formData: FormData): Promise<EstadoFormulario>
    -> si sale bien, redirect(`/socios/${socioId}`).
  cambiarEstadoSocioAccion(socioId: string, estado: "activo" | "inactivo"): Promise<void>
    -> redirect(`/socios/${socioId}`).
  Campos del formulario: nombreCompleto, telefono, documento.
src/app/(app)/pagos/acciones.ts (requerirRol("/pagos")):
  registrarPagoAccion(socioId: string, prev: EstadoFormulario, formData: FormData): Promise<EstadoFormulario>
    -> si sale bien, redirect(`/socios/${socioId}?pago=ok`).
  Campos: planId, metodo, montoBs.
src/app/(app)/ajustes/planes/acciones.ts (requerirRol("/ajustes")):
  crearPlanAccion(prev: EstadoFormulario, formData: FormData): Promise<EstadoFormulario>
    -> redirect("/ajustes/planes").
  editarPlanAccion(planId: string, prev: EstadoFormulario, formData: FormData): Promise<EstadoFormulario>
    -> redirect("/ajustes/planes").
  cambiarEstadoPlanAccion(planId: string, activo: boolean): Promise<void>
    -> redirect("/ajustes/planes").
  Campos: nombre, duracionUnidad, duracionCantidad, precioBs.
El tenantId de las altas sale de requerirRol(), nunca del formulario.

## 7. Demo para las visitas: scripts/admin/demo.ts
Después de crear el gimnasio demo (y también con --reset), cargá con la
service role:
- Planes: "Mensual" (1 mes, 200 Bs), "Trimestral" (3 meses, 540 Bs),
  "Pase semanal" (7 días, 70 Bs) y "Anual" (12 meses, 1900 Bs, inactivo).
- 14 socios con nombres bolivianos inventados y celulares ficticios
  +5917000XXXX: 5 al día (vencen en 10 a 25 días), 3 vencen en 1 a 6
  días, 1 vence hoy, 3 vencidos (hace 2, 9 y 30 días), 2 sin pagos.
  Uno de los al día tiene 3 pagos de historial; uno es inactivo.
- Pagos insertados directo (la service role salta RLS) con fechas
  coherentes con la regla de vigencias, calculadas desde hoy en
  America/La_Paz. registrado_por = el dueño demo.
Recordá: los scripts NO usan el alias @/ ni importan de src/ (Node
ejecuta el .ts quitando tipos). Imprimí un resumen: N planes, N socios, N pagos.

## Pruebas
- Unitarias (src/lib/**/*.test.ts): normalizarTelefono (al menos 8
  casos válidos e inválidos), limpiarBusqueda (comas, paréntesis, %, _,
  acentos y ñ se conservan), describirEstado (cada rama, singular y
  plural, hoy en el borde de 7 días), describirDuracion, esquemaPlan y
  esquemaPago (precios con coma, negativos, 3 decimales), mapeo de
  errores de registrarPago con un cliente simulado y aEstadoFormulario.
- Integración (tests/integration/nucleo-servidor.test.ts, con
  createFixture()): buscarSocios por nombre parcial (ej. "mar"
  encuentra "María Rojas"), por CI, y con
  q = "a,b)" no falla; crearSocio con CI repetido -> duplicado; dueño A
  no encuentra socios de B; crearPlan desde recepción -> permiso o
  no_encontrado, y la base no cambió (comprobado con admin);
  registrarPago con socio de B -> no_encontrado; registrarPago válido
  -> fechas iguales a calcularVigencia. Prefijo "t14-" y limpieza.

## Archivos que podés crear o tocar
src/lib/datos/*, src/lib/socios/*, src/lib/planes/*, src/lib/pagos/*,
los tres archivos acciones.ts indicados, scripts/admin/demo.ts,
tests/integration/nucleo-servidor.test.ts.

## PROHIBIDO
- Migraciones, páginas (page.tsx), componentes, src/lib/auth,
  src/lib/vigencia, proxy.ts, package.json.
- Usar la service role fuera de scripts/admin.
- any, // @ts-ignore, desactivar lint. Push o merge.

## Criterios de aceptación (corré cada uno y pegá la salida literal)
1. `npm.cmd run typecheck` -> sin errores.
2. `npm.cmd run lint` -> sin errores.
3. `npm.cmd run test` -> pasan todos.
4. `npm.cmd run test:integration` -> pasan todos, dos veces seguidas.
5. `npm.cmd run admin:demo -- --reset` -> resumen con 4 planes, 14
   socios y los pagos. Correlo DOS veces: la segunda deja lo mismo.
6. `npm.cmd run build` -> éxito.
7. Codificación:
   `node -e "const fs=require('fs');const {execSync}=require('child_process');const fl=execSync('git ls-files -m -o --exclude-standard',{encoding:'utf8'}).split(/\r?\n/).filter(f=>f&&/\.(ts|tsx|md|json|sql)$/.test(f));const malos=fl.filter(f=>{const t=fs.readFileSync(f,'utf8').replace(/https?:\/\/\S+/g,'');return t.includes('\uFFFD')||/[a-zA-Z]\?[a-z]/.test(t.replace(/\?\?|\?\.|\? /g,''))});console.log(malos.length?'MAL: '+malos.join(', '):'OK: '+fl.length+' archivos')"`
   -> OK.
8. `git status --short` -> solo archivos permitidos.

## Git
Si tu sandbox no te deja escribir en .git, dejá todo sin commitear y
anotalo. El director técnico commitea.

## Entrega (pegame esto de vuelta)
- Salida literal de los criterios 1 a 8.
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````

## Comando para lanzarla (PowerShell)
```powershell
Get-Content -Raw -Encoding utf8 "C:\Users\juice\Minerva-tareas\prompts\T14.txt" | codex exec -C "C:\Users\juice\Minerva-tareas\14-servidor-nucleo" -s workspace-write -c sandbox_workspace_write.network_access=true --add-dir "C:\Users\juice\AppData\Local\npm-cache" -
```

## Cierre (2026-11-18)
**APROBADA sin correcciones.** Revisé todo el código: las acciones empiezan con `requerirRol`, el `tenantId` sale del contexto y nunca del formulario, la búsqueda limpia comas y paréntesis antes del filtro `.or()`, los errores de `registrar_pago` llegan a cada campo y la base no filtra sus mensajes. Además, Codex corrigió por su cuenta el orden de borrado de la demo (gimnasio primero, después las cuentas). 88 pruebas, 68 de integración (dos veces), build y demo dos veces: 4 planes, 14 socios y 14 pagos. Integrada en `main` (`3917605`).

**Pendientes que deja:**
- **Búsqueda sin acentos:** "maria" no encuentra a "María". Se resuelve en la orden de la puerta del Hito 3, con `unaccent` y una columna de búsqueda.
- **Código muy apretado** (varias instrucciones por línea): en las próximas órdenes a Codex pedir una instrucción por línea.
- **Contraseñas de la demo:** el `--reset` regenera las contraseñas temporales; el fundador las ve corriendo `npm run admin:demo -- --reset`.
