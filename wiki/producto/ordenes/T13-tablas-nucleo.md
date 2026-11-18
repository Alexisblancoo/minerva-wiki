---
titulo: "Orden T13: Tablas de planes, socios y pagos con RLS"
tipo: orden
tarea: T13
hito: 2
agente: Codex
rama: tarea/13-tablas-nucleo
zona_critica: true
estado: aprobada
depende_de: [T04, T05, T20]
fuentes: []
relacionadas:
  - "[[hito-2-tareas]]"
  - "[[modelo-datos]]"
  - "[[multi-tenant-rls]]"
  - "[[ADR-012-regla-de-vigencias-y-renovacion]]"
  - "[[ADR-015-pagos-por-funcion-de-base]]"
  - "[[T04-migracion-base-rls]]"
  - "[[T20-calculo-vigencias]]"
creado: 2026-11-18
actualizado: 2026-11-18
confianza: media
---

**Por qué existe:** El Hito 2 necesita las tablas `planes`, `socios` y `pagos`. Es la base de las tareas T14 a T16.
**Para qué sirve:** Deja el aislamiento por gimnasio y por rol garantizado en la base, y el registro de pagos atómico en una sola función ([[ADR-015-pagos-por-funcion-de-base]]).
**Cómo se usa:** El fundador la lanza con Codex (comando al final). **Lanzarla autoriza a Codex a aplicar esta migración en `minerva-dev`**, como en la T04. El director técnico revisa el SQL y corre las pruebas por fuera. Al cerrar, `/cerrar-tarea T13`.

````
# ORDEN T13 — Tablas de planes, socios y pagos con RLS

AGENTE: Codex. ZONA CRÍTICA: sí (migración, RLS, vencimientos).
Pruebas obligatorias.
RAMA: tarea/13-tablas-nucleo (YA CREADA por el director técnico)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\13-tablas-nucleo
(ya tiene .env.local y node_modules). No toques otras carpetas.
Leé AGENTS.md, supabase/migrations/ y src/lib/vigencia/ primero.
En PowerShell usá npm.cmd y npx.cmd. Poca RAM: un comando pesado a la vez.

## Codificación (obligatorio)
- Creá y editá archivos SOLO con apply_patch. NUNCA escribas archivos
  desde PowerShell (Set-Content, Out-File, >, echo): los acentos se rompen.
- Excepción: src/lib/supabase/database.types.ts lo escribe `npm.cmd run db:types`.
- El criterio 8 lo verifica.

## Contexto (decidido, no lo cambies)
- Ya existen tenants, tenant_users y las funciones
  private.tenant_ids_del_usuario() y private.rol_en_tenant(uuid). Usalas.
- Regla de vigencias (ADR-012), ya programada en TypeScript en
  src/lib/vigencia (calcularVigencia, hoyEnLaPaz, sumarDuracion):
  - Duración: unidad 'dias' | 'meses' y cantidad entera > 0.
  - Meses calendario: se conserva el día; si el mes destino no lo tiene,
    se recorta al último día (31 de enero + 1 mes = 28/29 de febrero).
  - fecha_vencimiento = fecha_inicio + duración. Al día mientras
    hoy <= fecha_vencimiento, con "hoy" en America/La_Paz.
  - Renovación: si hoy <= vencimiento actual, el período nuevo empieza
    en el vencimiento actual; si está vencido o no tiene, empieza hoy.
- Los pagos se registran SOLO con una función de base (registrar_pago),
  nunca con INSERT directo: así el pago y el nuevo vencimiento del socio
  se escriben juntos y nadie puede inventar fechas.
- Lección de la T04: a authenticated nunca le quedan TRUNCATE, TRIGGER
  ni REFERENCES en tablas nuevas.

## Objetivo
UNA migración nueva en supabase/migrations/ (nombre
<timestamp>_planes_socios_pagos.sql) que cree lo siguiente.

### Tabla public.planes
- id uuid pk default gen_random_uuid()
- tenant_id uuid not null references tenants(id) on delete cascade
- nombre text not null, 1 a 60 caracteres
- duracion_unidad text not null check in ('dias','meses')
- duracion_cantidad integer not null check (> 0 y <= 366)
- precio_bs numeric(10,2) not null check (>= 0)
- activo boolean not null default true
- created_at timestamptz not null default now()
- unique (tenant_id, nombre) y unique (id, tenant_id)

### Tabla public.socios
- id, tenant_id (igual que planes)
- nombre_completo text not null, 1 a 120 caracteres
- telefono_whatsapp text not null check (~ '^\+[1-9][0-9]{7,14}$')
- documento text null, 1 a 20 caracteres si no es null
- estado text not null default 'activo' check in ('activo','inactivo')
- fecha_vencimiento_actual date null
- created_at timestamptz not null default now()
- unique (id, tenant_id)
- índice único parcial (tenant_id, documento) where documento is not null
- índices (tenant_id, nombre_completo) y (tenant_id, fecha_vencimiento_actual)

### Tabla public.pagos
- id uuid pk, tenant_id (on delete cascade)
- socio_id uuid not null; plan_id uuid not null
- FK compuestas: (socio_id, tenant_id) -> socios(id, tenant_id) y
  (plan_id, tenant_id) -> planes(id, tenant_id), SIN cláusula ON DELETE
  (NO ACTION). NUNCA uses RESTRICT: rompería el borrado en cascada del
  tenant que usan las pruebas.
- registrado_por uuid not null references auth.users(id)
- monto_bs numeric(10,2) not null check (>= 0)
- metodo text not null check in ('efectivo','qr','transferencia','otro')
- fecha_inicio date not null; fecha_vencimiento date not null,
  check (fecha_vencimiento > fecha_inicio)
- paid_at timestamptz not null default now()
- índices (tenant_id, paid_at desc) y (socio_id, paid_at desc)

### Permisos y RLS (las tres tablas con RLS activo)
- revoke all de anon. A authenticated: solo lo que sigue.
- planes: SELECT para miembros activos del tenant. INSERT y UPDATE solo
  si private.rol_en_tenant(tenant_id) = 'dueno' (using y with check).
  Sin DELETE: un plan se desactiva con activo = false.
  Columnas: insert (tenant_id, nombre, duracion_unidad, duracion_cantidad,
  precio_bs); update (nombre, duracion_unidad, duracion_cantidad,
  precio_bs, activo).
- socios: SELECT, INSERT y UPDATE para miembros activos (dueño y
  recepción). Sin DELETE: la baja es estado = 'inactivo'.
  Columnas: insert (tenant_id, nombre_completo, telefono_whatsapp,
  documento); update (nombre_completo, telefono_whatsapp, documento,
  estado). fecha_vencimiento_actual NO se puede escribir directo.
- pagos: solo SELECT para miembros activos. Sin INSERT, UPDATE ni DELETE.

### Funciones
1. public.hoy_la_paz(p_ahora timestamptz default now()) returns date
   -> (p_ahora at time zone 'America/La_Paz')::date. stable.
2. public.calcular_periodo(p_hoy date, p_vencimiento_actual date,
   p_unidad text, p_cantidad integer)
   returns table (fecha_inicio date, fecha_vencimiento date)
   -> la misma regla que calcularVigencia de src/lib/vigencia. immutable.
   Meses con make_interval(months => p_cantidad) (Postgres ya recorta al
   último día del mes). Unidad o cantidad inválidas -> raise exception.
3. public.registrar_pago(p_socio_id uuid, p_plan_id uuid, p_metodo text,
   p_monto_bs numeric default null) returns public.pagos
   security definer, set search_path = '', en este orden:
   a. Bloquea la fila del socio (select ... for update). Si no existe o
      el usuario no es miembro activo de su tenant
      (private.rol_en_tenant(tenant_id) is null) -> raise exception
      'socio_no_encontrado' (mismo error en los dos casos: no revela
      que el socio existe en otro gimnasio).
   b. El plan debe existir, ser del mismo tenant y estar activo; si no,
      'plan_no_valido'.
   c. p_metodo fuera de la lista -> 'metodo_no_valido'. p_monto_bs
      negativo -> 'monto_no_valido'. Si es null, se usa precio_bs del plan.
   d. hoy = public.hoy_la_paz(); período = public.calcular_periodo(hoy,
      socio.fecha_vencimiento_actual, plan.duracion_unidad,
      plan.duracion_cantidad).
   e. Inserta el pago con registrado_por = auth.uid() y actualiza el
      socio: fecha_vencimiento_actual = período.fecha_vencimiento,
      estado = 'activo'. Devuelve la fila del pago.
   Todos los errores con raise exception '<código>' using errcode = 'P0001'.
- Execute: revoke de public y anon; grant a authenticated en las tres.

## Aplicar y tipos
- Aplicala con `npx.cmd --yes supabase db push --db-url` y el valor de
  SUPABASE_DB_URL de .env.local. NO imprimas ese valor ni lo copies a
  ningún archivo.
- NO apliques SQL a mano. NO edites migraciones ya aplicadas: si hay
  que corregir, creá otra migración.
- Después: `npm.cmd run db:types`.

## Pruebas de integración: tests/integration/nucleo-datos.test.ts
Usá createFixture() de tests/integration/ayudas.ts (dos gimnasios, dueño
y recepción en cada uno). Planes, socios y pagos de prueba con nombres
que empiecen con "t13-". Limpiá todo en afterAll. Un caso por test:
1. Aislamiento: dueño y recepción de A no ven, crean ni editan planes,
   socios ni pagos de B (lectura vacía; escritura con error o 0 filas,
   comprobado con admin).
2. Recepción no puede crear ni editar planes; el dueño sí.
3. Recepción crea y edita socios y los da de baja con estado = 'inactivo'.
   Ningún rol puede borrar socios ni escribir fecha_vencimiento_actual
   directo (comprobado con admin: el valor no cambió).
4. Nadie puede insertar, editar ni borrar en pagos directo.
5. registrar_pago, primer pago: fecha_inicio = hoy en La Paz,
   vencimiento según el plan, socio actualizado y
   monto = precio del plan cuando p_monto_bs es null.
6. Renovación al día: con vencimiento futuro (puesto con admin), el
   período nuevo empieza en ese vencimiento.
7. Renovación vencida: con vencimiento pasado, empieza hoy. El socio
   inactivo que paga queda activo.
8. registrar_pago con socio de B desde A -> 'socio_no_encontrado' y
   nada escrito en B. Plan de B con socio de A -> 'plan_no_valido'.
   Plan inactivo -> 'plan_no_valido'. Método inválido -> 'metodo_no_valido'.
   Monto negativo -> 'monto_no_valido'.
9. hoy_la_paz('2026-11-19T02:00:00Z') = '2026-11-18' (22:00 en Bolivia)
   y hoy_la_paz('2026-11-19T04:00:00Z') = '2026-11-19'.
10. calcular_periodo da lo mismo que calcularVigencia de src/lib/vigencia
   en al menos 12 casos en una tabla: 31-01 + 1 mes (año normal y
   bisiesto), 31-03 + 1 mes, 30-11 + 3 meses, días (7 y 30), cambio de
   año, renovación al día, el mismo día del vencimiento, vencido ayer y
   sin vencimiento previo.
11. Borrar el tenant con admin borra sus planes, socios y pagos (la
   limpieza del fixture lo usa; si falla, es la FK).

## Archivos que podés crear o tocar
supabase/migrations/<nueva>.sql, src/lib/supabase/database.types.ts
(generado), tests/integration/nucleo-datos.test.ts y, solo si hace
falta, tests/integration/ayudas-nucleo.ts (ayudas nuevas). README.md:
solo agregar al final una sección "Tablas del núcleo" de 3 a 6 líneas.

## PROHIBIDO
- Tocar migraciones existentes, src/app, src/components, src/lib (salvo
  database.types.ts), scripts/, proxy.ts.
- any, // @ts-ignore, desactivar reglas de lint.
- Imprimir o versionar claves. Push o merge.

## Criterios de aceptación (corré cada uno y pegá la salida literal)
1. `npx.cmd --yes supabase db push --db-url <oculto>` -> aplicada.
2. `npm.cmd run db:types` -> database.types.ts con planes, socios,
   pagos, registrar_pago, calcular_periodo y hoy_la_paz.
3. `npm.cmd run typecheck` -> sin errores.
4. `npm.cmd run lint` -> sin errores.
5. `npm.cmd run test` -> pasan todos.
6. `npm.cmd run test:integration` -> pasan todos, DOS veces seguidas.
7. Sin residuos: consultá con admin que no quedan planes, socios ni
   tenants con nombre que empiece con "t13-" o "T04 ".
8. Codificación:
   `node -e "const fs=require('fs');const {execSync}=require('child_process');const fl=execSync('git ls-files -m -o --exclude-standard',{encoding:'utf8'}).split(/\r?\n/).filter(f=>f&&/\.(ts|tsx|md|json|sql)$/.test(f));const malos=fl.filter(f=>{const t=fs.readFileSync(f,'utf8').replace(/https?:\/\/\S+/g,'');return t.includes('\uFFFD')||/[a-zA-Z]\?[a-z]/.test(t.replace(/\?\?|\?\.|\? /g,''))});console.log(malos.length?'MAL: '+malos.join(', '):'OK: '+fl.length+' archivos')"`
   -> OK. Si da MAL, corregí el texto, NO toques archivos fuera de alcance.
9. `git status --short` -> solo archivos permitidos.

## Git
Si tu sandbox no te deja escribir en .git, dejá todo sin commitear y
anotalo. El director técnico commitea.

## Entrega (pegame esto de vuelta)
- Salida literal de los criterios 1 a 9.
- El SQL completo de la migración.
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````

## Comando para lanzarla (PowerShell)
```powershell
Get-Content -Raw -Encoding utf8 "C:\Users\juice\Minerva-tareas\prompts\T13.txt" | codex exec -C "C:\Users\juice\Minerva-tareas\13-tablas-nucleo" -s workspace-write -c sandbox_workspace_write.network_access=true --add-dir "C:\Users\juice\AppData\Local\npm-cache" --add-dir "C:\Users\juice\.supabase" -
```

## Cierre (2026-11-18)
**APROBADA con un ajuste del director técnico.** Codex aplicó la migración y una correctiva propia (rechazo de NULL en la unidad, la cantidad y el método). Revisé el SQL: RLS por gimnasio y rol, permisos por columna, `fecha_vencimiento_actual` no se puede escribir directo, pagos solo por `registrar_pago` (bloquea la fila del socio, mismo error para un socio ajeno o inexistente) y funciones sin permiso para `anon`. Ajuste: la limpieza del fixture borraba usuarios antes que gimnasios y no revisaba errores. Los usuarios que habían registrado pagos no se podían borrar, y quedaron 8 cuentas `t04-` sueltas. Ahora borra primero los gimnasios y falla si algo queda. Menor: el caso sin vencimiento de la prueba cruzada pasa `0001-01-01` en vez de null (el camino null lo cubre el primer pago). Typecheck, lint, 56 pruebas y 65 de integración. Integrada en `main` (`43bc227`).
