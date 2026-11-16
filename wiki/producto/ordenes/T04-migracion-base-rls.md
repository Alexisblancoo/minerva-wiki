---
titulo: "Orden T04: Migración base (tenants, tenant_users) y RLS"
tipo: orden
tarea: T04
hito: 1
agente: Codex
rama: tarea/04-migracion-base-rls
zona_critica: true
estado: aprobada
depende_de: [T03]
fuentes: []
relacionadas:
  - "[[hito-1-tareas]]"
  - "[[agentes]]"
  - "[[modelo-datos]]"
  - "[[multi-tenant-rls]]"
  - "[[ADR-004-datos-supabase-rls-y-zod]]"
  - "[[T03-entorno-supabase]]"
creado: 2026-11-15
actualizado: 2026-11-15
confianza: media
---

**Por qué existe:** Guarda la orden exacta entregada al ejecutor de la T04.
**Para qué sirve:** Trazabilidad: revisar la entrega contra lo que se pidió.
**Cómo se usa:** Queda en `borrador` hasta que se cumplan las dos condiciones de abajo; ahí pasa a `lista` y se copia el bloque a Codex. Al cerrar, `/cerrar-tarea T04`.

## Condiciones para lanzarla
1. ~~[[T03-entorno-supabase]] integrada en `main`.~~ **Hecho el 2026-11-16** (`bf96504`).
2. ~~Proyecto de Supabase de desarrollo y `.env.local`~~ **Hecho el 2026-11-15:** proyecto `minerva-dev` (ref `bovezszyedjaffdahdrx`, región `sa-east-1`, plan gratis, organización "Minerva"). `.env.local` de `minerva-app` tiene las cuatro variables; `SUPABASE_DB_URL` usa el pooler de sesión (`aws-1-sa-east-1.pooler.supabase.com:5432`).

> **Verificado el 2026-11-15, sin Docker:** `supabase migration list --db-url`, `supabase gen types typescript --db-url` y `--project-id` funcionan en esta máquina. La clave anon lee `auth/settings` (200) y es rechazada en la API de admin (403); la service role entra (200).
>
> **Si esta orden se corre en otra PC:** `.env.local` no viaja por git. Hay que copiarlo a mano, o regenerar la contraseña de la base en el panel de Supabase y volver a armarlo.

````
# ORDEN T04 — Migración base (tenants, tenant_users) con RLS

AGENTE: Codex. ZONA CRÍTICA: migraciones SQL y RLS. Pruebas
obligatorias.
RAMA: tarea/04-migracion-base-rls (YA CREADA por el director técnico
desde main, con la T03 integrada)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\04-migracion-base-rls
(no toques C:\Users\juice\Minerva ni otras carpetas). Ya tiene
.env.local con las cuatro variables y `npm ci` hecho. Leé AGENTS.md
primero.

## Git y permisos en esta tarea
- No crees ni cambies ramas. Nada de pull, push ni merge.
- Si tu sandbox no te deja escribir en .git, NO cambies ninguna
  configuración de git ni pidas permisos elevados: dejá todo sin
  commitear, anotalo en la entrega y entregá la lista de archivos.
  El director técnico hace los commits.
- Esta tarea necesita red (Supabase y npx). Si un comando falla por
  red o por permisos fuera de la carpeta, anotá el error literal (sin
  claves ni cadena de conexión) y detenete en ese paso.

## Objetivo
Crear la primera migración: tablas `tenants` y `tenant_users`, las
funciones auxiliares de pertenencia y las políticas RLS, aplicarla
al proyecto de Supabase de desarrollo, generar los tipos de
TypeScript y demostrar con pruebas de integración que un usuario de
un negocio no puede leer ni modificar datos de otro.

## Contexto (decisiones ya tomadas, no las cambies)
- ADR-004: toda tabla de negocio lleva tenant_id y RLS activo. Sin
  política explícita, el acceso queda denegado.
- Roles: 'dueno' y 'recepcion' (ADR-002).
- El proyecto de Supabase de desarrollo ya existe y .env.local ya
  tiene NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY y SUPABASE_DB_URL. NO imprimas sus
  valores en la terminal ni en la entrega, y no los copies a ningún
  archivo.
- No hay Docker. La CLI de Supabase se usa con `npx --yes supabase`,
  sin agregarla a package.json.
- En esta etapa el alta de usuarios y negocios se hace SOLO con la
  service role (script de admin, tarea T08). Por eso los usuarios
  autenticados no pueden insertar, modificar ni borrar filas de
  tenant_users: es más restrictivo que la matriz de la wiki, a
  propósito.

## Esquema exacto
tenants
- id uuid primary key default gen_random_uuid()
- nombre text not null, con check de longitud entre 1 y 120
- telefono_contacto text not null
- estado_suscripcion text not null default 'piloto', con check en
  ('piloto', 'activo', 'suspendido')
- vigencia_hasta date null
- created_at timestamptz not null default now()

tenant_users
- id uuid primary key default gen_random_uuid()
- tenant_id uuid not null references tenants(id) on delete cascade
- user_id uuid not null references auth.users(id) on delete cascade
- rol text not null, con check en ('dueno', 'recepcion')
- activo boolean not null default true
- created_at timestamptz not null default now()
- unique (tenant_id, user_id)
- índice en (user_id)

Funciones auxiliares, en un esquema `private` (no expuesto por la
API), con `security definer`, `stable` y `set search_path = ''`:
- private.tenant_ids_del_usuario() returns setof uuid: los
  tenant_id donde auth.uid() tiene fila activa.
- private.rol_en_tenant(p_tenant_id uuid) returns text: el rol
  activo de auth.uid() en ese tenant, o null.
Revocá execute a public y anon; concedé execute a authenticated.

Políticas y permisos
- `alter table ... enable row level security` en las dos tablas.
- tenants, SELECT para authenticated: id dentro de
  private.tenant_ids_del_usuario().
- tenants, UPDATE para authenticated: solo si
  private.rol_en_tenant(id) = 'dueno' (en using y en with check).
  Además, permisos por columna: revocá UPDATE de la tabla a
  authenticated y concedé UPDATE solo sobre (nombre,
  telefono_contacto). Así el dueño no puede cambiar su propio
  estado_suscripcion ni vigencia_hasta.
- tenants: sin políticas de INSERT ni DELETE para authenticated.
- tenant_users, SELECT para authenticated: la fila propia
  (user_id = auth.uid()), o cualquier fila de un tenant donde
  private.rol_en_tenant(tenant_id) = 'dueno'.
- tenant_users: sin políticas de INSERT, UPDATE ni DELETE.
- Revocá todos los permisos de las dos tablas al rol anon.
- En las políticas usá `(select auth.uid())` en lugar de
  `auth.uid()` directo, por rendimiento.

## Archivos que podés crear o tocar
- supabase/config.toml (generado por `npx --yes supabase init`)
- supabase/migrations/<marca-de-tiempo>_base_tenants.sql (creala
  con `npx --yes supabase migration new base_tenants`)
- src/lib/supabase/database.types.ts (generado, no escrito a mano)
- src/lib/supabase/browser.ts, server.ts, admin.ts: SOLO para
  pasar el genérico `Database` a los clientes.
- tests/integration/rls-base.test.ts
- tests/integration/ayudas.ts
- vitest.integration.config.ts
- vitest.config.ts: SOLO para excluir tests/integration/ de
  `npm run test`.
- package.json: SOLO agregar los scripts "test:integration" y
  "db:types". Cero dependencias nuevas.
- .gitignore: agregar supabase/.temp y supabase/.branches si la
  CLI los crea.
- README.md: sección corta "Base de datos".

## Archivos y acciones PROHIBIDOS
- NO crear tablas de socios, planes, pagos ni notificaciones.
- NO crear login, páginas, rutas de API ni proxy/middleware.
- NO aplicar SQL a mano desde el panel de Supabase ni con otra
  herramienta: todo cambio de esquema va por la migración.
- NO editar una migración ya aplicada: si hay que corregir, creá
  una migración nueva.
- NO desactivar RLS ni usar la service role en las pruebas para
  las afirmaciones (solo para preparar y limpiar datos).
- NO usar `any` ni `// @ts-ignore`.
- NO imprimir ni commitear claves. NO push, NO merge a main.

## Pasos
1. Confirmá con `git branch --show-current` que estás en
   tarea/04-migracion-base-rls.
2. `npx --yes supabase init` y creá la migración.
3. Escribí el SQL del esquema, funciones, políticas y permisos.
4. Aplicala: `npx --yes supabase db push --db-url` con el valor de
   SUPABASE_DB_URL tomado de .env.local sin mostrarlo.
   SI LA CLI EXIGE DOCKER O FALLA LA CONEXIÓN: detenete, no busques
   otra vía, e informalo en la entrega con el error literal (sin la
   cadena de conexión).
5. Generá los tipos en src/lib/supabase/database.types.ts con la
   CLI y dejá el comando en el script "db:types". Si la generación
   exige Docker o un token que no está en .env.local, detenete e
   informalo: NO escribas los tipos a mano.
6. Pasá `Database` como genérico a los tres clientes.
7. vitest.integration.config.ts: incluye solo tests/integration/,
   carga .env.local, corre en serie (sin paralelismo entre
   archivos) y con tiempo límite de 30 s por prueba. Script
   "test:integration": `vitest run --config
   vitest.integration.config.ts`.
8. tests/integration/ayudas.ts: con el cliente admin crea dos
   negocios (A y B) y cuatro usuarios (dueño y recepción de cada
   uno) con correos únicos del tipo
   `t04-<uuid>@example.test` y contraseñas generadas al azar en
   tiempo de ejecución, confirmados. Devuelve un cliente con sesión
   iniciada (clave anon + signInWithPassword) por cada usuario.
   Función de limpieza que borra usuarios y negocios creados.
9. tests/integration/rls-base.test.ts. Preparación en beforeAll,
   limpieza en afterAll (también si algo falla). Casos:
   Aislamiento
   - Dueño de A lista tenants: ve exactamente 1 fila, la de A.
   - Dueño de A pide por id el tenant B: 0 filas.
   - Dueño de A lista tenant_users: ve 2 filas, ambas de A.
   - Recepción de A lista tenant_users: ve solo su propia fila.
   - Recepción de A no ve ninguna fila de tenant_users de B.
   Escritura
   - Dueño de A actualiza `nombre` de A: funciona.
   - Dueño de A actualiza `nombre` de B: 0 filas afectadas y B
     queda igual (verificalo con el cliente admin).
   - Dueño de A intenta cambiar `estado_suscripcion` de A: error de
     permisos y el valor no cambia.
   - Recepción de A actualiza `nombre` de A: 0 filas afectadas.
   - Dueño de A intenta insertar un tenant: rechazado.
   - Dueño de A intenta insertarse en tenant_users de B: rechazado.
   - Recepción de A intenta cambiar su propio rol a 'dueno':
     rechazado o 0 filas, y el rol no cambia.
   - Dueño de A intenta borrar el tenant A: rechazado o 0 filas.
   Bajas y anónimos
   - Con el cliente admin, poné activo = false a recepción de A:
     ese usuario pasa a ver 0 tenants.
   - Un cliente con clave anon y sin sesión ve 0 filas en las dos
     tablas o recibe error de permisos.
   Restricciones
   - Con el cliente admin, insertar rol 'profesor' falla por el
     check. Insertar dos veces el mismo (tenant_id, user_id) falla
     por unique.
10. README.md: sección "Base de datos" de 8 líneas como máximo:
    cómo aplicar migraciones, cómo regenerar tipos, cómo correr
    las pruebas de integración y qué variables hacen falta.
11. Commits chicos en español e imperativo.

## Criterios de aceptación (corré cada uno y pegá la salida)
1. `npm run typecheck` -> sin errores.
2. `npm run lint` -> sin errores.
3. `npm run test` -> pasan todos y NO corre tests/integration/.
4. `npm run test:integration` -> pasan todos los casos del paso 9.
5. `npm run test:integration` una segunda vez seguida -> pasa
   igual (la limpieza no deja residuos).
6. `npm run build` -> éxito.
7. `git diff main --stat` -> solo archivos de la lista permitida;
   package.json sin dependencias nuevas.
8. `git branch --show-current` -> tarea/04-migracion-base-rls (y
   `git status --short` si no pudiste commitear).

## Entrega (pegame esto de vuelta)
- Rama usada y `git log --oneline main..HEAD`.
- Salida literal de los criterios 1 a 7 (sin claves ni cadena de
  conexión).
- El SQL completo de la migración.
- Comando exacto con el que generaste los tipos.
- Qué NO pudiste hacer o qué decidiste distinto a la orden y por qué.
````

## Corrección 1 (2026-11-16) — devuelta

**Motivo:** README guardado en otra codificación (acentos rotos) y con las secciones de T02/T03 borradas o cortadas; pruebas agrupadas en 3 bloques sin verificar con admin que nada cambió; el rol `authenticated` conserva `TRUNCATE`, `TRIGGER` y `REFERENCES` (verificado con `supabase db query --read-only`); script `db:types` solo para Windows. Lo que estuvo bien: el SQL de la migración, la cobertura de casos, la limpieza sin residuos y el revisor de seguridad de Supabase sin hallazgos.

````
# CORRECCIÓN T04 — devuelta por el director técnico

AGENTE: Codex. ZONA CRÍTICA. Seguís en la misma carpeta y la misma rama:
C:\Users\juice\Minerva-tareas\04-migracion-base-rls (tarea/04-migracion-base-rls).
Tus cambios de la entrega anterior siguen ahí, sin commitear. NO los descartes:
corregí sobre ellos. En PowerShell usá `npx.cmd` y `npm.cmd`.

## Qué estuvo bien (no lo rompas)
- El SQL de la migración 20261116060609_base_tenants.sql es correcto y ya está
  aplicado. NO lo edites.
- Las pruebas cubren los casos pedidos, pasan dos veces seguidas y la limpieza
  no deja residuos (verificado en la base: 0 tenants, 0 usuarios t04-).
- Los tipos generados y el genérico Database en los tres clientes.

## Qué hay que corregir

### 1. Codificación (bloqueante)
README.md, tests/integration/rls-base.test.ts y tests/integration/ayudas.ts
quedaron guardados en una codificación que NO es UTF-8: los acentos se ven
como "�" (ej. "Instalaci�n", "a�sla", "recepci�n"). TODO archivo de texto que
escribas debe quedar en UTF-8 sin BOM. Si escribís desde PowerShell, no uses
Set-Content/Out-File sin -Encoding; preferí escribir con node:
`node -e "require('fs').writeFileSync(ruta, contenido, 'utf8')"` o tu
herramienta de edición de archivos.

### 2. README.md (bloqueante)
Borraste la sección "Variables de entorno" (es de la tarea T03) y cortaste la
sección "PWA" (tarea T02). Hacé esto:
- Restaurá README.md exactamente como está en main:
  `git show main:README.md` y escribilo en UTF-8 (sin cambiar nada).
- Agregá AL FINAL una sección "## Base de datos" de 8 líneas como máximo, en
  español correcto con acentos, en infinitivo (ej. "Aplicar migraciones:"),
  con: cómo aplicar migraciones, cómo regenerar tipos, cómo correr las pruebas
  de integración y qué variables hacen falta.
- Resultado esperado: `git diff main -- README.md` muestra SOLO líneas
  agregadas al final.

### 3. Pruebas de integración más precisas (bloqueante)
En tests/integration/rls-base.test.ts:
- Partí los 3 bloques grandes en UN `it` POR CASO (un caso = una afirmación de
  la lista de la orden T04, paso 9). Nombres en español que digan qué se
  verifica. Así, si algo falla, se sabe qué.
- Donde hoy aceptás "error o 0 filas", agregá además la verificación con el
  cliente admin de que NADA cambió:
  a. Recepción de A intenta cambiar su rol a 'dueno' -> con admin, su rol
     sigue siendo 'recepcion'.
  b. Dueño de A intenta borrar el tenant A -> con admin, el tenant A sigue
     existiendo.
  c. Dueño de A intenta insertarse en tenant_users de B -> con admin, no
     existe ninguna fila (tenant B, usuario dueño de A).
  d. Dueño de A intenta insertar un tenant -> con admin, no existe ningún
     tenant con ese nombre.
- La prueba de "baja" (activo = false) debe correr de forma que no afecte a las
  demás: dejala como último caso del archivo, o restaurá activo = true al
  terminarla.

### 4. Migración nueva para quitar privilegios sobrantes (bloqueante)
Verificado en la base: el rol authenticated conserva TRUNCATE, TRIGGER y
REFERENCES sobre public.tenants y public.tenant_users (Supabase los concede por
defecto). TRUNCATE ignora RLS. La orden pedía que authenticated solo tuviera
SELECT (y UPDATE de dos columnas en tenants).
- Creá una migración NUEVA con `npx.cmd --yes supabase migration new
  quitar_privilegios_sobrantes` (no edites la anterior) con:
  - revoke truncate, references, trigger on public.tenants,
    public.tenant_users from authenticated;
  - alter default privileges for role postgres in schema public revoke
    truncate, references, trigger on tables from anon, authenticated;
    (para que las tablas futuras no los reciban)
  - Un comentario arriba explicando por qué.
- Aplicala con `npx.cmd --yes supabase db push --db-url` (valor de
  SUPABASE_DB_URL de .env.local, sin mostrarlo). Si la CLI te pide
  confirmación, usá `--yes`.
- Regenerá los tipos con `npm.cmd run db:types` (deberían quedar iguales).

### 5. Script db:types portable (no bloqueante, pero hacelo)
El script inline de package.json usa `npx.cmd`, que no existe en Linux/macOS.
Movelo a scripts/db-types.mjs (archivo nuevo permitido):
- Carga .env.local con `loadEnvConfig` de `@next/env` (ya está instalado como
  dependencia de next).
- Usa `npx.cmd` en Windows y `npx` en el resto (`process.platform`).
- No imprime la cadena de conexión.
- Escribe src/lib/supabase/database.types.ts.
package.json: "db:types": "node scripts/db-types.mjs". Nada más cambia en
package.json.

## Archivos que podés tocar en esta corrección
README.md, tests/integration/*, supabase/migrations/ (solo la migración
nueva), scripts/db-types.mjs, package.json (solo el script db:types),
src/lib/supabase/database.types.ts (solo regenerado).

## Criterios de aceptación (corré cada uno y pegá la salida)
1. `npm.cmd run typecheck` -> sin errores.
2. `npm.cmd run lint` -> sin errores.
3. `npm.cmd run test` -> pasan todos y NO corre tests/integration/.
4. `npm.cmd run test:integration` dos veces seguidas -> pasan las dos; pegá
   la lista de nombres de las pruebas (deben ser unas 17).
5. `npm.cmd run build` -> éxito.
6. Ningún archivo de texto cambiado o nuevo contiene el carácter de reemplazo:
   `node -e "const fs=require('fs');const {execSync}=require('child_process');const fs2=execSync('git ls-files -m -o --exclude-standard',{encoding:'utf8'}).split(/\r?\n/).filter(f=>f&&!f.endsWith('.png'));const malos=fs2.filter(f=>fs.readFileSync(f,'utf8').includes('\uFFFD'));console.log(malos.length?'MAL: '+malos.join(', '):'OK: '+fs2.length+' archivos en UTF-8')"`
7. `git diff main -- README.md` -> solo líneas agregadas al final.
8. `git status --short` -> solo archivos permitidos.

## Git
No hagas commits si tu sandbox no puede escribir en .git (no reintentes con
bypass ni cambies configuración). El director técnico commitea.

## Entrega
- Salida literal de los criterios 1 a 8 (sin claves ni cadena de conexión).
- SQL completo de la migración nueva.
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````
