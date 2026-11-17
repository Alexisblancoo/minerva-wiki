---
titulo: "Orden T11: Verificación del Hito 1"
tipo: orden
tarea: T11
hito: 1
agente: OpenCode
rama: tarea/11-verificacion-hito-1
zona_critica: false
estado: aprobada
depende_de: [T07, T10]
fuentes: []
relacionadas:
  - "[[hito-1-tareas]]"
  - "[[plan-construccion]]"
  - "[[agentes]]"
  - "[[T07-guardas-rol]]"
  - "[[T10-estructura-ui]]"
  - "[[seguridad]]"
creado: 2026-11-16
actualizado: 2026-11-16
confianza: media
---

**Por qué existe:** Guarda la orden exacta entregada al ejecutor de la T11.
**Para qué sirve:** Comprobar de punta a punta lo que [[plan-construccion]] pide para dar el Hito 1 por terminado: dos gimnasios aislados y recepción sin acceso a las vistas del dueño. Además, `npm audit`.
**Cómo se usa:** Se lanza **después de integrar [[T10-estructura-ui]]**, con OpenCode, en `C:\Users\juice\Minerva-tareas\11-verificacion-hito-1` (comando al final). Si encuentra fallas no las arregla: las reporta y el director técnico decide. Al cerrar, `/cerrar-tarea T11` y el Hito 1 se marca terminado en [[roadmap]].

````
# ORDEN T11 — Verificación del Hito 1 (no arreglar, comprobar)

AGENTE: OpenCode. Verificación de seguridad de punta a punta.
RAMA: tarea/11-verificacion-hito-1 (YA CREADA por el director técnico)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\11-verificacion-hito-1
(ya tiene .env.local y node_modules). No toques otras carpetas.
Leé AGENTS.md primero. La máquina tiene poca RAM: corré los comandos
de a uno y detené `npm run start` apenas termines.

## Objetivo
Una prueba de integración que recorra el escenario del plan del Hito 1
con datos reales en Supabase y con el servidor de Next corriendo, más
el informe de `npm audit`. Si algo falla, NO lo arregles: dejá la
prueba afirmando el comportamiento correcto y reportalo.

## Contexto (no lo cambies)
- Alta de gimnasios: `altaGimnasio(admin, {nombre, telefono, dueno,
  recepcion})` en scripts/admin/alta-gimnasio.ts (importalo con la
  extensión .ts). Devuelve las contraseñas temporales.
- Contexto: `cargarContexto(supabase)` en src/lib/auth/contexto-datos.ts.
- Rutas y roles: `RUTAS`, `rutaInicio` en src/lib/auth/permisos.ts.
  /panel y /ajustes son solo del dueño; /hoy, /socios y /pagos de los
  dos roles.
- Con cacheComponents, una página que redirige por rol puede responder
  307 o 200 con la redirección dentro del HTML. Lo que se exige es que
  el contenido protegido NO llegue: el título de la página del dueño
  ("Panel del gimnasio", "Ajustes") no puede aparecer en el HTML que
  recibe recepción.
- Cookies de sesión para fetch: creá un cliente con `createServerClient`
  de @supabase/ssr con un almacén de cookies en memoria (getAll/setAll
  sobre un Map), hacé signInWithPassword, y armá el header Cookie con
  lo que quedó en el Map. Así las cookies tienen el formato exacto que
  espera la app.

## Archivos que podés crear o tocar
- tests/integration/hito-1.test.ts
- tests/integration/ayudas-hito-1.ts (fixture propio)

## PROHIBIDO
- NO tocar src/, scripts/, migraciones, package.json, configuración ni
  otras pruebas. NO correr `npm audit fix`.
- NO `any` ni `// @ts-ignore`. NO imprimir claves ni contraseñas.
- NO hacer push ni merge.

## La prueba (tests/integration/hito-1.test.ts)
beforeAll: con altaGimnasio crea "T11 Gimnasio A" y "T11 Gimnasio B",
cada uno con un dueño y una recepción (`t11-<uuid>@example.test`).
afterAll: borra los 4 usuarios y los 2 tenants (también si algo falla).

Bloque 1 — datos (siempre corre):
1. Cada uno de los 4 usuarios: cargarContexto devuelve su tenant y su
   rol.
2. Cada usuario de A: lee tenants y tenant_users y solo ve filas de A;
   intenta actualizar el nombre de B -> 0 filas afectadas y, con
   admin, B no cambió. Lo mismo al revés para B.
3. Recepción de A intenta actualizar el nombre de A -> no cambia
   (solo el dueño puede).

Bloque 2 — rutas (`describe.skipIf(!process.env.MINERVA_BASE_URL)`),
con fetch y `redirect: "manual"`:
4. Sin cookies: /panel, /hoy, / -> 307 con location /login.
5. Recepción de A: /hoy, /socios, /pagos -> 200 y el HTML contiene su
   título. /panel y /ajustes -> 307 a /hoy, o 200 SIN "Panel del
   gimnasio" / "Ajustes" en el HTML. / -> termina en /hoy.
6. Dueño de A: /panel y /ajustes -> 200 con su título. / -> /panel.
7. El HTML de /hoy para recepción de A contiene "T11 Gimnasio A" y NO
   contiene "T11 Gimnasio B".
8. Con sesión, /login -> redirige a /.

## Criterios de aceptación (corré cada uno y pegá la salida)
1. `npm run typecheck` -> sin errores.
2. `npm run lint` -> sin errores.
3. `npm run test` -> pasan todos.
4. `npm run test:integration` (sin MINERVA_BASE_URL) -> pasan; el
   bloque 2 aparece como omitido.
5. `npm run build`, después `npm run start` en segundo plano, y con
   MINERVA_BASE_URL=http://localhost:3000 `npm run test:integration`
   dos veces -> pegá la lista de pruebas con su resultado. Detené el
   servidor.
6. Con admin: 0 usuarios `t11-%@example.test` y 0 tenants "T11 %".
7. `npm audit` -> pegá el resumen. Para cada vulnerabilidad alta o
   crítica: paquete, si es dependencia directa o de desarrollo, y si
   llega al código que corre en producción.
8. `git diff main --stat` -> solo tus archivos.

## Entrega (pegame esto de vuelta)
- `git log --oneline main..HEAD`.
- Salida literal de los criterios 1 a 8.
- Tabla del plan del Hito 1: cada punto de "Cómo se comprueba que
  funciona" con CUMPLE / NO CUMPLE y la prueba que lo demuestra.
- FALLAS ENCONTRADAS (o "ninguna", diciendo qué intentaste).
````

## Comando para lanzarla (PowerShell)
```powershell
cd "C:\Users\juice\Minerva-tareas\11-verificacion-hito-1"; opencode run --auto -m "opencode/deepseek-v4.1-flash-free#high" (Get-Content -Raw -Encoding utf8 "C:\Users\juice\Minerva-tareas\prompts\T11.txt")
```

## Cierre (2026-11-17)
**APROBADA a la primera. Con ella el Hito 1 queda terminado.** 13 pruebas nuevas (`e7c77c3`): dos gimnasios creados con `altaGimnasio`, aislamiento de lectura y escritura en los dos sentidos, recepción sin permiso para editar su gimnasio, y 8 pruebas de rutas contra `next start` con cookies reales de `@supabase/ssr`. Recepción no recibe el contenido de `/panel` ni de `/ajustes`. 62 pruebas de integración dos veces con el servidor, 0 residuos.

**Hallazgos:**
1. **Errores de `Date.now()` en el log del servidor** en cada página protegida: con `cacheComponents` Next también pre-renderiza en el pedido y el cliente de Supabase lee la hora al cargar la sesión. No filtraba datos, pero llenaba el log. El director técnico lo corrigió con `await connection()` dentro de `getContexto` (`b99463d`), no en el cliente de Supabase, para no afectar a las server actions. Verificado: 0 errores en el log.
2. **`npm audit`:** 0 altas o críticas; 10 moderadas de `minimatch`, transitivas de `shadcn` (CLI; su CSS sí se importa en `globals.css`, pero el código vulnerable es del CLI) y de `typescript-eslint` (desarrollo). No llegan al código de producción. Se acepta y se revisa cuando `shadcn` publique la corrección.
3. El plan del Hito 1 vive en la wiki, no en el repo; OpenCode reconstruyó la tabla desde la orden y coincide con [[plan-construccion]].

Pendientes menores anotados: `getUsuarioActual` (T06) quedó sin uso después de la T07.
