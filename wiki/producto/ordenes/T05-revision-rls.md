---
titulo: "Orden T05: Revisión adversaria de RLS"
tipo: orden
tarea: T05
hito: 1
agente: OpenCode
rama: tarea/05-revision-rls
zona_critica: true
estado: aprobada
depende_de: [T04]
fuentes: []
relacionadas:
  - "[[hito-1-tareas]]"
  - "[[agentes]]"
  - "[[T04-migracion-base-rls]]"
  - "[[multi-tenant-rls]]"
  - "[[seguridad]]"
creado: 2026-11-16
actualizado: 2026-11-16
confianza: alta
---

**Por qué existe:** Guarda la orden exacta entregada al ejecutor de la T05.
**Para qué sirve:** Que un agente distinto del que escribió la RLS (Codex) intente romperla antes de construir encima.
**Cómo se usa:** La lanza el director técnico con `opencode run` en `C:\Users\juice\Minerva-tareas\05-revision-rls`. Corre en paralelo con [[T06-login]] y [[T08-alta-admin]]. Al cerrar, `/cerrar-tarea T05`.

````
# ORDEN T05 — Revisión adversaria de RLS (intentá romperla)

AGENTE: OpenCode. ZONA CRÍTICA: RLS. Pruebas obligatorias.
RAMA: tarea/05-revision-rls (YA CREADA por el director técnico)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\05-revision-rls
(ya tiene .env.local y node_modules). No toques otras carpetas.
Leé AGENTS.md primero.

## Objetivo
Otro agente escribió las tablas `tenants` y `tenant_users` con RLS
(supabase/migrations/). Tu trabajo es ATACARLAS: escribir pruebas de
integración que intenten saltar el aislamiento entre gimnasios por
caminos que las pruebas actuales (tests/integration/rls-base.test.ts)
no cubren. Cada prueba afirma el comportamiento SEGURO.

## Contexto (decisiones ya tomadas, no las cambies)
- Leé las dos migraciones y tests/integration/rls-base.test.ts y
  tests/integration/ayudas.ts antes de escribir nada.
- Roles: 'dueno' y 'recepcion'. authenticated solo tiene SELECT en las
  dos tablas y UPDATE de (nombre, telefono_contacto) en tenants.
- Las funciones private.tenant_ids_del_usuario() y
  private.rol_en_tenant(uuid) son security definer en el esquema
  `private`, que la API NO debe exponer.
- Proyecto Supabase de desarrollo compartido: limpiá todo lo que crees
  (también si una prueba falla). Correos únicos `t05-<uuid>@example.test`.

## Archivos que podés crear o tocar
- tests/integration/rls-adversaria.test.ts
- tests/integration/ayudas-adversaria.ts (tu propio fixture; NO
  modifiques ayudas.ts)

## Archivos y acciones PROHIBIDOS
- NO crear ni editar migraciones, ni aplicar SQL a la base.
- NO tocar src/, package.json, configuración, ni las pruebas existentes.
- NO imprimir claves ni la cadena de conexión.
- NO usar `any` ni `// @ts-ignore`. NO hacer push ni merge.
- SI ENCONTRÁS UN AGUJERO: NO lo arregles. Dejá la prueba escrita
  afirmando el comportamiento seguro (va a fallar), seguí con el
  resto y reportalo en la entrega con la evidencia. El director
  técnico decide la corrección.

## Casos mínimos (uno por `it`, nombres en español)
1. Las funciones del esquema private NO se pueden llamar por la API:
   POST `${URL}/rest/v1/rpc/tenant_ids_del_usuario` y
   `/rpc/rol_en_tenant` con sesión de un dueño -> no devuelven datos
   (404 o error). Usá fetch con los headers apikey y Authorization.
2. Pedir el esquema private con el header `Accept-Profile: private`
   (y `Content-Profile` en un POST) -> rechazado.
3. Dueño de A intenta cambiar el `id` de su tenant al id de B ->
   error, y con admin ambos tenants siguen iguales.
4. Dueño de A intenta poner `nombre` vacío -> error (check).
5. Dueño de A intenta `upsert` en tenants con el id de B -> error y B
   no cambia.
6. Filtros tramposos: dueño de A con `.or("tenant_id.eq.<B>,...")` y
   recepción de A con `.in("tenant_id", [A, B])` sobre tenant_users ->
   solo filas propias permitidas.
7. Conteo: recepción de A con `select("*", { count: "exact", head:
   true })` sobre tenant_users -> count 1; sobre tenants -> count 1.
8. Token falsificado: cliente con un JWT inventado (firma inválida) en
   Authorization -> 401 o 0 filas, nunca datos.
9. Usuario con membresía en DOS gimnasios (dueño en A, recepción en B,
   creada por admin en la prueba): puede actualizar `nombre` de A y NO
   el de B; ve exactamente los 2 tenants.
10. Dueño de A desactivado (activo=false por admin) -> ya no puede
    actualizar A ni ver tenant_users de A.
11. Usuario borrado por admin (auth.admin.deleteUser) cuyo token
    todavía no venció -> 0 filas en ambas tablas.
12. Recepción de A intenta leer `estado_suscripcion` de B por
    cualquier vía -> 0 filas.
Podés agregar más casos que se te ocurran; cada uno con su `it`.

## Pasos
1. `git branch --show-current` -> tarea/05-revision-rls.
2. Escribí el fixture y las pruebas.
3. Corré `npm run test:integration` (corre rls-base y la tuya).
4. Commits chicos en español e imperativo.

## Criterios de aceptación (corré cada uno y pegá la salida)
1. `npm run typecheck` -> sin errores.
2. `npm run lint` -> sin errores.
3. `npm run test` -> pasan todos y NO corre tests/integration/.
4. `npm run test:integration` dos veces seguidas -> pegá la lista de
   pruebas con su resultado (las que fallen = agujeros encontrados).
5. Después de correrlas, con el cliente admin: 0 usuarios
   `t05-%@example.test` y 0 tenants creados por tu fixture.
6. `git diff main --stat` -> solo tus 2 archivos.

## Entrega (pegame esto de vuelta)
- `git log --oneline main..HEAD`.
- Salida literal de los criterios 1 a 6.
- AGUJEROS ENCONTRADOS: lista con prueba, qué pasó y por qué es grave
  (o "ninguno", diciendo qué intentaste).
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````

## Cierre (2026-11-16)
**APROBADA.** OpenCode escribió 16 pruebas adversarias (`fa254b0`, `ef4288d`) y encontró un agujero: la rama "fila propia" de la política de lectura de `tenant_users` no exigía `activo`, así que un usuario desactivado seguía viendo su tenant y su rol. El director técnico escribió la migración `20261116075250_exigir_membresia_activa_en_fila_propia.sql` (`1a57a9b`), aplicada en `minerva-dev` con OK del fundador. 33 pruebas de integración pasan dos veces seguidas, sin residuos `t05-%`.
