---
titulo: "Orden T08: Alta de gimnasios y datos de demostración"
tipo: orden
tarea: T08
hito: 1
agente: Codex
rama: tarea/08-alta-admin
zona_critica: true
estado: aprobada
depende_de: [T04]
fuentes: []
relacionadas:
  - "[[hito-1-tareas]]"
  - "[[agentes]]"
  - "[[multi-tenant-rls]]"
  - "[[seguridad]]"
  - "[[T04-migracion-base-rls]]"
creado: 2026-11-16
actualizado: 2026-11-16
confianza: media
---

**Por qué existe:** Guarda la orden exacta entregada al ejecutor de la T08.
**Para qué sirve:** Hasta que exista una pantalla de usuarios, los gimnasios y sus cuentas se crean con un script de admin (decisión de la T04). También deja un gimnasio de demostración para mostrar en las visitas.
**Cómo se usa:** La lanza el director técnico con `codex exec -C` en `C:\Users\juice\Minerva-tareas\08-alta-admin`. Corre en paralelo con [[T05-revision-rls]] y [[T06-login]]. Al cerrar, `/cerrar-tarea T08`.

````
# ORDEN T08 — Alta de gimnasios y datos de demostración (script de admin)

AGENTE: Codex. ZONA CRÍTICA: usa la service role (salta RLS).
Pruebas obligatorias.
RAMA: tarea/08-alta-admin (YA CREADA por el director técnico)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\08-alta-admin
(ya tiene .env.local y node_modules). No toques otras carpetas.
Leé AGENTS.md primero. En PowerShell usá npm.cmd y npx.cmd.

## Codificación (obligatorio, falló en la T04)
- Creá y editá archivos SOLO con tu herramienta de edición de
  archivos (apply_patch). NUNCA escribas archivos desde PowerShell
  (Set-Content, Out-File, >, echo): los acentos se rompen.
- El criterio 7 lo verifica.

## Objetivo
Dos comandos de terminal para el dueño de Minerva:
1. `npm run admin:alta -- --nombre "Gimnasio X" --telefono +59170000000
   --dueno dueno@correo.com [--recepcion r1@correo.com ...]`: crea el
   gimnasio, las cuentas y sus membresías, e imprime UNA vez las
   contraseñas temporales.
2. `npm run admin:demo [-- --reset]`: crea (o recrea con --reset) el
   gimnasio "Gimnasio Demo Minerva" con un dueño y una recepción de
   demostración, para mostrar el sistema en las visitas.

## Contexto (decisiones ya tomadas, no las cambies)
- Tablas `tenants` y `tenant_users` en supabase/migrations/. Solo la
  service role puede insertar en ellas.
- Node 24 ejecuta TypeScript directo (`node archivo.ts`) quitando los
  tipos. Por eso los scripts:
  - usan solo sintaxis borrable (nada de enum, namespace ni
    parameter properties),
  - NO usan el alias `@/` ni importan archivos de src/,
  - importan solo paquetes ya instalados: @supabase/supabase-js, zod
    y @next/env (para cargar .env.local con loadEnvConfig).
- La lógica va en una función exportada que recibe el cliente admin,
  para poder probarla. El bloque que lee la línea de comandos solo
  corre cuando el archivo se ejecuta directamente.
- Datos de demostración fijos:
  - Gimnasio: nombre "Gimnasio Demo Minerva", teléfono +59170000000.
  - Dueño: dueno.demo@minerva.test. Recepción: recepcion.demo@minerva.test.
  - Contraseñas: generadas al azar en cada alta, impresas una vez.
  - Todavía no hay tablas de socios: la demo es solo gimnasio y cuentas.

## Archivos que podés crear o tocar
- scripts/admin/alta-gimnasio.ts (función altaGimnasio + CLI)
- scripts/admin/demo.ts (CLI de la demo; puede importar
  ./alta-gimnasio.ts con extensión .ts)
- tests/integration/alta-gimnasio.test.ts
- package.json: SOLO agregar los scripts "admin:alta" y "admin:demo".
- tsconfig.json: SOLO si hace falta `allowImportingTsExtensions` para
  que typecheck acepte el import con extensión .ts (con `noEmit` ya
  activo). Explicalo en la entrega.
- README.md: SOLO agregar una sección "## Administración" (6 líneas
  como máximo) antes de "## Fechas y zona horaria".

## Archivos y acciones PROHIBIDOS
- NO tocar src/, migraciones, ni las pruebas existentes.
- NO agregar dependencias.
- NO imprimir la service role ni la cadena de conexión. Las
  contraseñas temporales se imprimen solo al final del alta exitosa.
- NO usar `any` ni `// @ts-ignore`. NO hacer push ni merge.

## Reglas de altaGimnasio
- Entrada validada con Zod: nombre 1 a 120 caracteres; teléfono en
  formato +591 seguido de 8 dígitos; dueño: un correo; recepción: 0 a
  5 correos; todos los correos distintos entre sí (en minúsculas).
- Crea el tenant con estado 'piloto', después cada usuario con
  `auth.admin.createUser({ email, password, email_confirm: true })` y
  su fila en tenant_users con el rol correcto.
- Contraseña temporal: 16 caracteres o más, con `crypto.randomBytes` o
  `crypto.getRandomValues`, que cumpla mayúscula, minúscula y dígito.
- TODO O NADA: si cualquier paso falla (por ejemplo, un correo que ya
  existe), borra lo que haya creado en esa corrida (usuarios y tenant)
  y lanza un error claro en español que diga qué correo falló. Nunca
  borra cuentas que existían antes.
- Devuelve { tenantId, cuentas: [{ email, rol, passwordTemporal }] }.
- La CLI imprime una tabla con correo, rol y contraseña temporal, y un
  aviso: "Guardá estas contraseñas ahora: no se vuelven a mostrar."

## Reglas de admin:demo
- Sin --reset: si ya existe el usuario dueno.demo@minerva.test, no
  hace nada y lo dice.
- Con --reset: borra las dos cuentas demo y el gimnasio demo (y solo
  esos) y los vuelve a crear.

## Pruebas (tests/integration/alta-gimnasio.test.ts, contra Supabase)
Usá correos `t08-<uuid>@example.test` y limpiá todo en afterAll.
1. Alta con dueño y 2 recepciones -> tenant 'piloto', 3 cuentas, 3
   membresías con los roles correctos.
2. El dueño creado puede iniciar sesión con su contraseña temporal
   (signInWithPassword con la clave anon) y ve solo su tenant.
3. Todo o nada: alta donde la segunda recepción usa un correo que ya
   existe -> error que nombra ese correo, y con admin: no quedó el
   tenant nuevo ni las cuentas nuevas, y la cuenta que ya existía
   sigue intacta.
4. Validación: teléfono "70000000" sin +591, correos repetidos y 6
   recepciones -> error de validación sin crear nada.
5. Contraseña temporal: 16 o más caracteres, distinta en cada cuenta.

## Criterios de aceptación (corré cada uno y pegá la salida)
1. `npm.cmd run typecheck` -> sin errores.
2. `npm.cmd run lint` -> sin errores.
3. `npm.cmd run test` -> pasan todos.
4. `npm.cmd run test:integration` dos veces -> pasan todas.
5. `npm.cmd run admin:demo`, después `npm.cmd run admin:demo` otra vez
   (debe decir que ya existe) y `npm.cmd run admin:demo -- --reset`
   -> pegá la salida REEMPLAZANDO cada contraseña por "********".
   Al terminar, la demo queda creada (es para usarla).
6. Con admin: 0 usuarios `t08-%@example.test` y 0 tenants de prueba.
7. Codificación:
   `node -e "const fs=require('fs');const {execSync}=require('child_process');const fl=execSync('git ls-files -m -o --exclude-standard',{encoding:'utf8'}).split(/\r?\n/).filter(f=>f&&/\.(ts|tsx|md|json)$/.test(f));const malos=fl.filter(f=>{const t=fs.readFileSync(f,'utf8');return t.includes('\uFFFD')||/[a-zA-Z]\?[a-z]/.test(t.replace(/\?\?|\?\.|\? /g,''))});console.log(malos.length?'MAL: '+malos.join(', '):'OK: '+fl.length+' archivos')"`
   -> OK.
8. `git status --short` -> solo archivos permitidos.

## Git
No crees ni cambies ramas. Si tu sandbox no te deja escribir en .git,
no reintentes con bypass ni cambies configuración: dejá todo sin
commitear y anotalo. El director técnico commitea.

## Entrega (pegame esto de vuelta)
- Salida literal de los criterios 1 a 8 (contraseñas tapadas).
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````

## Cierre (2026-11-16)
**APROBADA.** Reanudada tras el corte por memoria. `altaGimnasio` valida con Zod, crea tenant `piloto`, cuentas y membresías, y ante cualquier fallo borra solo lo creado en esa corrida (probado contra una cuenta preexistente). Contraseñas de 27 caracteres con `randomBytes`. `allowImportingTsExtensions` agregado a `tsconfig.json` para el import `.ts` de la demo. Verificado por el director técnico: typecheck, lint, 47 pruebas, 22 de integración, build y `admin:demo`; en la base, 0 residuos `t08-%` y la demo con 2 membresías. El director técnico revirtió el escape `&#63;` en el badge del README (fuera de alcance). Commits `6b25f49`, `90c6cda`, `d3dd0d6`.
