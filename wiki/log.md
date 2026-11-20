# Bitácora — Minerva

Registro cronológico de operaciones sobre la wiki (solo se agrega al final).

## [2026-11-13] ingesta | Plan fundacional de Minerva
- Creada la estructura inicial de 3 capas (`CLAUDE.md`, `raw/`, `wiki/`).
- Guardada la fuente original en `raw/fundacion/2026-11-13-plan-fundacional.md`.
- Creados [[2026-11-13-plan-fundacional]], [[vision]], [[supuestos]] e [[index]].
- Pendiente visto bueno del fundador y respuestas a las 5 preguntas de diseño antes de armar `validacion/`, `arquitectura/`, `decisiones/`, `producto/`, `negocio/` y `roadmap.md`.

## [2026-11-13] decidir | Definiciones operativas del MVP (WhatsApp, alcance, roles, zona horaria, QR y hosting)
- Creados [[ADR-001-whatsapp-numero-central-y-tope]] y [[ADR-002-alcance-mvp-planes-roles-y-pagos]].
- Actualizados [[vision]] y [[supuestos]] (`S-04`, `S-07`, `S-08`, `S-09`) con las decisiones tomadas y sin tocar `raw/`.

## [2026-11-13] validacion | Kit de validación en calle para Fase 0
- Creados [[guion-visita]], [[plantilla-entrevista]] y [[tablero-seguir-parar]] en `wiki/validacion/`.
- Actualizado [[index]] con las nuevas páginas de `decisiones/` y `validacion/`.

## [2026-11-13] arquitectura | ADRs del stack y documentación de arquitectura MVP (paso 5)
- Partido [[ADR-002-alcance-mvp-planes-roles-y-pagos]] dejando solo alcance (planes, roles y pagos).
- Creados [[ADR-003-monolito-nextjs-typescript]], [[ADR-004-datos-supabase-rls-y-zod]], [[ADR-005-whatsapp-cloud-api-oficial]], [[ADR-006-tareas-programadas-cron]], [[ADR-007-zona-horaria-utc-la-paz]], [[ADR-008-cobro-qr-conciliacion-manual]] y [[ADR-009-hosting-y-regla-comercial]].
- Creadas las 7 páginas de `wiki/arquitectura/` ([[vision-general]], [[modelo-datos]], [[multi-tenant-rls]], [[rutas-servidor]], [[whatsapp]], [[tareas-programadas]], [[seguridad]]), marcando dependencias explícitas de supuestos `S-xx`.
- Actualizado [[index]] y detenida la ejecución en paso 5 a la espera de las primeras entrevistas para paso 6.

## [2026-11-13] decidir | Demo desechable permitida en Fase 0 (ADR-010)
- Creado [[ADR-010-demo-desechable-fase-0]] (3 pantallas, máximo 3 días, sin login/DB/WhatsApp real, sin reutilizar código).
- Ajustada la regla de Fase 0 en `CLAUDE.md` y actualizados [[vision]], [[guion-visita]] (mostrar solo después de las preguntas) e [[index]].

## [2026-11-13] validacion | Ajuste de guion de visita y regla de cierre en tablero
- Actualizado [[guion-visita]] con nueva apertura de usted, dolor principal primero, cuantificación de vencidos/plata perdida, sistemas previos, precio fijo `[PRECIO] Bs/mes`, cierre con seña QR reembolsable o WhatsApp escrito, y notas prácticas de horario/recepción.
- Actualizado [[tablero-seguir-parar]] aclarando que solo cuenta como piloto cerrado una seña pagada o confirmación escrita (no un "sí" verbal).

## [2026-11-13] decidir | Construcción del MVP antes de completar visitas de Fase 0 (ADR-011)
- Creado [[ADR-011-construccion-mvp-antes-visitas]] aceptando explícitamente el riesgo de programar sobre supuestos `S-01` a `S-09` sin validar, con límite de 3 semanas hasta el Hito 3.
- Marcado [[ADR-010-demo-desechable-fase-0]] como reemplazado por `ADR-011`.
- Ajustada la regla de Fase 0 en `CLAUDE.md` y actualizados [[vision]], [[guion-visita]] (sistema real en lugar de demo) e [[index]].
- Creados [[roadmap]] y [[plan-construccion]] con los 4 hitos, criterios de verificación y dependencias `S-xx`.


## [2026-11-13] producto | Orquestación del Hito 1 en 11 tareas
- Repo `minerva-app` irá en `C:\Users\juice\minerva` (fuera de OneDrive). Supabase en proyecto cloud de desarrollo (sin Docker por ahora); migraciones en `supabase/migrations`.
- Creado [[agentes]] con el registro de agentes. Hito 1 dividido en T01-T11, en serie; T04-T09 son zona crítica.

## [2026-11-13] ingesta | Videos de agencia de sistemas a medida
- Fuente guardada por el director técnico en `raw/competencia/2026-11-13-videos-agencia-sistemas-a-medida.md` a pedido explícito del fundador (excepción a "raw/ solo lo escribe el fundador").
- Creados [[2026-11-13-videos-agencia]] y [[competidor-agencia-sistemas-a-medida]]. Agregados `S-10` y `S-11` a [[supuestos]], ambos ABIERTO; `S-01` a `S-09` sin cambios.
- Corrección: lo señalado antes como contradicción con [[ADR-008-cobro-qr-conciliacion-manual]] es una brecha: ese ADR trata el cobro de Minerva a gimnasios, no la verificación de pagos de socios.
- Guardada la orden [[T01-scaffold]] en `wiki/producto/ordenes/`. Actualizado [[index]].

## [2026-11-13] producto | T01 aprobada e integrada; S-11 con observación del fundador
- T01 (scaffold de `minerva-app`, OpenCode) APROBADA a la primera: revisada contra la orden y los ADR-003/004; typecheck, lint, test y build verificados por el director técnico; integrada en `main` de `C:\Users\juice\Minerva`. Registro en [[agentes]].
- Actualizado `S-11` en [[supuestos]] con la observación del fundador sobre billares y gimnasios en Santa Cruz (señal de mercado, no de disposición a pagar).
- Pendientes: `npm audit` en tarea aparte y decisión sobre `cacheComponents` antes de T07.

## [2026-11-13] producto | Repos subidos a GitHub y orden T02
- Subidos como privados: `minerva-wiki` (rama `master`) y `minerva-app` (`main` y `tarea/01-scaffold`), cuenta del fundador. El fundador continuará en otra PC clonando desde GitHub.
- Creada la orden [[T02-pwa]] (Antigravity): PWA sin cacheo de datos por seguridad en dispositivos compartidos de recepción.

## [2026-11-15] revisar | Puesta a punto de la bóveda: propiedades, Bases, plantillas, lint y plugins
- Corregido: [[T02-pwa]] faltaba en [[index]]; [[tablero-seguir-parar]] contradecía a [[ADR-011-construccion-mvp-antes-visitas]] ("no se escribe código"); `tipo` mal usado en `validacion/` y `ordenes/`; fecha límite del Hito 3 escrita como fecha absoluta (2026-12-04) en `CLAUDE.md` y [[roadmap]].
- Nuevos tipos `validacion`, `orden` y `vertical`; propiedad `estado` en los 11 ADR y propiedades de tarea en las órdenes.
- Tableros en vivo con Obsidian Bases: `visitas.base`, `decisiones.base` y `ordenes.base`. El marcador de [[tablero-seguir-parar]] y la tabla de tareas de [[agentes]] dejan de mantenerse a mano.
- Carpeta `plantillas/` (negocio visitado, entrevista cruda, ADR, orden) conectada al plugin Templates.
- `tools/lint-wiki.mjs` con gancho `pre-commit`: frontmatter, tipos, wikilinks rotos, páginas fuera del índice y cambios a `raw/`.
- Comandos en `.claude/commands/` y operaciones nuevas en `CLAUDE.md`: `ENTREVISTA`, `ORDENAR`, `CERRAR TAREA`.
- Plugins de la comunidad instalados: Git 2.43.0 y Advanced Tables 0.23.2. `.obsidian/workspace.json` deja de versionarse.

## [2026-11-15] ingesta | Plantilla de agendamiento médico (Gemini) y vertical de clínicas
- Fuente guardada por el mantenedor en `raw/verticales/2026-11-15-plantilla-clinicas-gemini.md` a pedido del fundador (excepción a "raw/ solo lo escribe el fundador"). Es una plantilla generada por IA, sin evidencia de mercado.
- Creados [[2026-11-15-plantilla-clinicas-gemini]] (qué se tomó y qué se descartó), [[vertical-clinicas]] (hipótesis en espera, sin código, con condición de apertura) y [[guion-visita-clinicas]].
- Agregados `S-13`, `S-14` y `S-15` a [[supuestos]], todos ABIERTO. No se adoptó la estructura `/docs` ni Evolution API (prohibida por [[ADR-005-whatsapp-cloud-api-oficial]]).

## [2026-11-15] decidir | Regla de vigencias y renovación (ADR-012)
- Creado [[ADR-012-regla-de-vigencias-y-renovacion]]: planes en días o meses calendario, vencimiento inclusivo, renovación desde el vencimiento si paga al día y desde hoy si paga vencido. Depende del nuevo supuesto `S-12`.
- Actualizados [[modelo-datos]] y [[rutas-servidor]] (`duracion_unidad` + `duracion_cantidad` en lugar de `duracion_dias`).

## [2026-11-15] producto | Tareas del Hito 1 por escrito y órdenes de la ola 1
- Creado [[hito-1-tareas]] con las 11 tareas, agente de cada una, olas en paralelo y bloqueos. Cambia respecto de lo anotado el 2026-11-13: la zona crítica es T04 a T08 y T09 pasa a ser CI.
- Órdenes listas para lanzar en paralelo: [[T02-pwa]] (Antigravity), [[T03-entorno-supabase]] (OpenCode) y [[T20-calculo-vigencias]] (Codex, adelantada del Hito 2).
- [[T04-migracion-base-rls]] queda en borrador: necesita T03 integrada y que el fundador cree el proyecto de Supabase y cargue `.env.local`. Nota agregada en [[multi-tenant-rls]]: la primera migración es más restrictiva que la matriz.
- Sin verificar: que la CLI de Supabase aplique migraciones y genere tipos sin Docker en esta máquina.

## [2026-11-15] decidir | Precio del piloto: 250 Bs/mes (ADR-013)
- El fundador delegó la definición del precio. Creados [[ADR-013-precio-del-piloto]] y [[precios-y-costos]]; reemplazado `[PRECIO]` en [[guion-visita]]; actualizados `S-09` en [[supuestos]] y [[roadmap]].
- Cifras de costo tomadas de búsquedas web, no de facturas: Supabase Pro 25 USD/mes, hosting 20 USD/mes (`[SUPUESTO]`), aviso de WhatsApp 0,0113 USD (terceros, sin confirmar en Meta).
- Pendiente del fundador: a cuánto le sale hoy el dólar al pagar servicios del exterior. Con 7 Bs el equilibrio es 2 gimnasios; con 15 Bs, 4.

## [2026-11-15] producto | Proyecto Supabase de desarrollo creado y precio aprobado
- A pedido del fundador, el mantenedor creó la organización "Minerva" y el proyecto `minerva-dev` (ref `bovezszyedjaffdahdrx`, `sa-east-1`, plan gratis) con la CLI, y escribió `.env.local` de `minerva-app` sin mostrar claves. La contraseña de la base solo existe dentro de `.env.local`.
- Verificado sin Docker: listado de migraciones y generación de tipos por `--db-url`. Claves anon y service role responden como se espera. Actualizada [[T04-migracion-base-rls]]: solo falta T03 integrada.
- Fundador aprueba [[ADR-013-precio-del-piloto]] con el dólar a 11,71 Bs. Rehecha la cuenta en [[precios-y-costos]]: costo fijo 539 Bs/mes, equilibrio con 3 gimnasios, +52 Bs/mes con 3 pilotos.

## [2026-11-15] producto | T02 bloqueada por el sandbox de Antigravity; worktrees por tarea
- Intento 1 de [[T02-pwa]]: Antigravity no pudo crear la rama (`.git/index.lock: Permission denied`) y un gancho de seguridad frenó el reintento con bypass. No tocó archivos. No cuenta como devuelta: fue un problema de entorno, no de la entrega.
- Creados worktrees en `C:\Users\juice\Minerva-tareas\` para `tarea/02-pwa` y `tarea/20-calculo-vigencias`. T03 corre en `C:\Users\juice\Minerva` (ya estaba en curso en esa carpeta).
- [[T02-pwa]] pasa a versión 2 (sin escribir en git; commits del director técnico) y [[T20-calculo-vigencias]] apunta a su worktree. Nota en [[agentes]].

## [2026-11-16] producto | T02 aprobada (Antigravity), pendiente de integrar
- Código correcto y dentro del alcance. El sandbox del agente no le dejó escribir iconos, ni correr test/build, ni usar git. El director técnico copió los PNG, corrió los 5 criterios (typecheck, lint, 4 pruebas, build con `/manifest.webmanifest`, curl a manifest, `sw.js` e icono) y hizo 6 commits en `tarea/02-pwa`.
- Integración a `main` a la espera de confirmación del fundador. Detalle en [[agentes]] y [[T02-pwa]].

## [2026-11-16] producto | T02 integrada en main; T03 aprobada (OpenCode)
- Con OK del fundador, `tarea/02-pwa` integrada en `main` (`1315fbf`); typecheck, lint y 4 pruebas pasan en `main`. Sin push.
- [[T03-entorno-supabase]] APROBADA a la primera: 11 pruebas, build sin `.env.local`, dependencias oficiales. Al integrarla choca solo `README.md` (las dos tareas agregaron una sección al final): se dejan ambas.
- Pendientes de T03 para la orden T07 (proxy y cabeceras de sesión) anotados en [[agentes]]. Al integrar T03, [[T04-migracion-base-rls]] pasa a `lista`.

## [2026-11-16] producto | T20 aprobada (Codex)
- Intento 1 bloqueado por entorno (carpeta equivocada y "dubious ownership"); intento 2 lanzado por el director técnico con `codex exec -C`.
- [[T20-calculo-vigencias]] APROBADA: 30 pruebas en 5 zonas horarias y prueba de mutaciones. 2 commits del director técnico en `tarea/20-calculo-vigencias` (pruebas antes que implementación). Entra limpia sobre `main`. Integración a la espera del fundador. Detalle en [[agentes]].

## [2026-11-16] producto | Ola 1 integrada en main y lanzamiento de la ola 2
- Con OK del fundador: [[T03-entorno-supabase]] (`bf96504`, conflicto de `README.md` resuelto conservando ambas secciones) y [[T20-calculo-vigencias]] (`2b703a7`) integradas en `main`.
- Creados worktrees `tarea/04-migracion-base-rls` (con `.env.local` copiado, ignorado por git) y `tarea/09-ci` en `C:\Users\juice\Minerva-tareas\`.
- [[T04-migracion-base-rls]] pasa a `en-curso` y apunta a su worktree. Creada [[T09-ci]] (OpenCode). Las dos las lanza el director técnico.

## [2026-11-16] producto | T09 aprobada (OpenCode), CI verde en GitHub
- [[T09-ci]] APROBADA a la primera: workflow con permisos de solo lectura, sin secretos, acciones v7 verificadas. Rama `tarea/09-ci` subida a GitHub; la primera corrida pasó en 1m14s. Integración a `main` a la espera del fundador.
- OpenCode desde la terminal necesita `-m opencode/deepseek-v4.1-flash-free#high`; sin eso falla con un modelo retirado. Nota en [[agentes]].

## [2026-11-16] producto | T04 devuelta a Codex con correcciones
- La migración está aplicada en `minerva-dev` y su lógica de seguridad es correcta (verificado con consultas de solo lectura y `supabase db advisors`, sin hallazgos). Limpieza de pruebas sin residuos.
- Devuelta por codificación rota y secciones borradas en README, pruebas agrupadas sin verificación de "nada cambió", privilegios sobrantes de `authenticated` y script `db:types` solo para Windows. Orden de corrección guardada al final de [[T04-migracion-base-rls]]; detalle en [[agentes]].

## [2026-11-16] producto | T04 aprobada tras una corrección (Codex)
- [[T04-migracion-base-rls]] APROBADA: dos migraciones aplicadas en `minerva-dev` (`base_tenants`, `quitar_privilegios_sobrantes`); `authenticated` solo con SELECT y UPDATE de dos columnas, verificado en la base. 17 pruebas de integración dos veces seguidas, sin residuos.
- Acentos reemplazados por `?` en textos (defecto del sandbox de Codex) corregidos por el director técnico. 5 commits en `tarea/04-migracion-base-rls`. Integración a la espera del fundador, junto con [[T09-ci]].

## [2026-11-16] producto | Ola 2 integrada en main y README reescrito
- Con OK del fundador: [[T09-ci]] (`1556c21`) y [[T04-migracion-base-rls]] (`5d2e55f`) integradas en `main` y subidas a GitHub. En `main`: typecheck, lint, 47 pruebas, 17 de integración y build pasan.
- El conflicto del README se resolvió reescribiéndolo completo a pedido del fundador: qué es, estado, stack, diagrama, puesta en marcha, scripts, variables, base de datos y seguridad, zona horaria, PWA, CI, estructura y reglas de trabajo.
- Instalada la skill de diseño `impeccable` 4.9.2 (github.com/pbakaus/impeccable, Apache 2.0) en `~/.claude/skills/`, copiando solo la carpeta de Claude Code y **sin** el hook automático del instalador. Su motor se descarga de los releases del repo y se verifica por SHA-256. Se usará para pantallas (T10 en adelante), no para documentos.

## [2026-11-16] producto | Ola 3 lanzada: T05, T06 y T08
- Wiki subida a GitHub. CI de `main` verde (run 43822526480).
- Decisión: se mantiene `cacheComponents`; la guía de Next 16 incluida en el proyecto explica cómo leer la sesión detrás de `<Suspense>`.
- Creadas [[T05-revision-rls]] (OpenCode), [[T06-login]] (Codex) y [[T08-alta-admin]] (Codex), con worktrees en `C:\Users\juice\Minerva-tareas\` (node_modules copiado de `main` con robocopy en ~80 s en lugar de `npm ci`). Las órdenes de Codex exigen editar con apply_patch y traen el criterio que detecta acentos rotos.

## [2026-11-16] producto | Ola 3: hallazgo de la T05 y Codex cortado por memoria
- [[T05-revision-rls]] encontró un agujero: un usuario desactivado seguía leyendo su propia fila de `tenant_users`. El director técnico escribió la migración `exigir_membresia_activa_en_fila_propia` en la rama de la T05; **no está aplicada**, falta el OK explícito del fundador.
- [[T06-login]] y [[T08-alta-admin]] fueron detenidas por Claude Code porque la máquina se quedó sin memoria (3,4 GB de RAM, 0,2 GB libres). El trabajo a medias quedó sin commitear en sus worktrees. La T08 ya dejó creada la demo en `minerva-dev`, sin residuos de prueba.
- Regla nueva: un agente pesado (Codex con build) a la vez, con los demás programas cerrados.

## [2026-11-16] producto | T05 aprobada y corrección de RLS aplicada
- Con OK del fundador se aplicó en `minerva-dev` la migración `exigir_membresia_activa_en_fila_propia`: un usuario desactivado ya no lee ninguna fila de `tenant_users`. Política verificada en la base.
- [[T05-revision-rls]] APROBADA: 33 pruebas de integración dos veces seguidas, sin residuos. Rama `tarea/05-revision-rls` con 3 commits, lista para integrar con OK del fundador.
- T06 y T08 las relanza el fundador a mano, de a una.

## [2026-11-16] producto | T05 integrada en main
- Con OK del fundador, [[T05-revision-rls]] integrada en `main` (`db50db0`) y subida. En `main`: typecheck, lint, 47 pruebas y 33 de integración pasan.
- T06 relanzada sola (reanudación sobre el trabajo a medias); la T08 va cuando termine.

## [2026-11-16] producto | T06 aprobada (Codex), T08 relanzada
- [[T06-login]] APROBADA tras reanudar: login con correo y contraseña, sesión validada con `getUser()` detrás de `<Suspense>`. 3 commits en `tarea/06-login`; integración a la espera del fundador.
- `codex exec` de esta versión no acepta `--full-auto`: se lanza con `-s workspace-write`. Nota en [[agentes]].
- [[T08-alta-admin]] relanzada sola.

## [2026-11-16] producto | T08 aprobada (Codex): ola 3 completa
- [[T08-alta-admin]] APROBADA: `npm run admin:alta` y `npm run admin:demo`, con rollback todo o nada. La demo "Gimnasio Demo Minerva" queda en `minerva-dev`; sus contraseñas se obtienen con `npm run admin:demo -- --reset`.
- Ola 3 completa: T05 en `main`; T06 y T08 aprobadas en sus ramas, integración a la espera del fundador. Falso positivo del criterio de acentos con URL anotado en [[agentes]].

## [2026-11-16] producto | Ola 3 integrada y órdenes de la ola 4
- Con OK del fundador, [[T06-login]] (`897c1aa`) y [[T08-alta-admin]] (`335ba52`) integradas en `main`, sin conflictos, y README puesto al día (`971480d`). En `main`: typecheck, lint, 53 pruebas, 42 de integración y build pasan. Subido a GitHub.
- Escritas [[T07-guardas-rol]] (Codex, lista, worktree creado), [[T10-estructura-ui]] (Antigravity) y [[T11-verificacion-hito-1]] (OpenCode), las dos últimas en borrador hasta integrar la anterior.
- Decisiones de la T07: rutas `/panel` y `/ajustes` solo dueño; `/hoy`, `/socios` y `/pagos` ambos; recepción en ruta del dueño va a `/hoy`; con varias membresías se usa la más antigua.
- Riesgo detectado al escribirlas: con `cacheComponents`, lo que una página dibuja fuera del `<Suspense>` que llama a `requerirRol` se prerenderiza y se envía a cualquiera. Las tres órdenes lo exigen o lo verifican.
- El criterio de acentos ahora ignora URL (falso positivo de T06 y T08).

## [2026-11-17] producto | T07 aprobada con correcciones (Codex)
- [[T07-guardas-rol]] APROBADA: proxy de sesión, contexto del gimnasio y guardas por rol. El director técnico corrigió la copia de headers internos en la redirección del proxy, una prueba del matcher que no probaba la configuración real y un error de lint que Codex había reportado como limpio. 4 commits en `tarea/07-guardas-rol`; integración a la espera del fundador. [[T10-estructura-ui]] pasa a lista.
- Modelo de Codex anotado en [[agentes]]: gpt-6-luna con razonamiento medium.

## [2026-11-17] producto | T07 integrada; T10 lista para Antigravity
- Con OK del fundador (que autorizó integrar todo lo que se apruebe), [[T07-guardas-rol]] integrada en `main` (`51cc607`) y subida. En `main`: typecheck, lint, 56 pruebas, 49 de integración y build pasan.
- Worktree de [[T10-estructura-ui]] creado desde ese `main`, con `src/components/app/` ya hecha para el sandbox de Antigravity.

## [2026-11-17] producto | T10 aprobada e integrada; T11 lista
- [[T10-estructura-ui]] APROBADA a la primera (Antigravity) e integrada en `main` (`b8017fc`), subida. Crítica de diseño con impeccable: sin hallazgos del detector; falta identidad visual antes del Hito 2.
- Worktree de [[T11-verificacion-hito-1]] creado desde ese `main`; la lanza el fundador con OpenCode.

## [2026-11-17] idea | Asistente contable con IA, en espera
- Nueva página [[asistente-contable-ia]] y nuevo tipo `idea` (carpeta `wiki/ideas/`, estados en-espera, en-evaluacion, activa, descartada) en `CLAUDE.md` y en el lint.
- Los cuatro prompts de Gemini se reescribieron para Minerva: gimnasios hoy y clínicas, consultorios y enfermerías después; 250 y 350 Bs/mes; costos reales de Supabase, hosting, WhatsApp e IA. Los originales describían otra empresa y no se guardaron, a pedido del fundador.
- En espera por foco (Hito 3 vence el 2026-12-04) y porque los estados financieros los firma un contador matriculado; las cifras tributarias quedan marcadas para verificar con un contador.

## [2026-11-17] producto | Hito 1 terminado
- [[T11-verificacion-hito-1]] APROBADA a la primera (OpenCode) e integrada en `main` (`33950ea`). CI verde (run 44026334202).
- El escenario de [[plan-construccion]] se cumple de punta a punta: dos gimnasios aislados y recepción sin acceso a las vistas del dueño, probado contra el servidor real.
- Hallazgo de la T11 corregido por el director técnico: `connection()` en `getContexto` elimina los errores de `Date.now()` del log. `npm audit`: 0 altas o críticas.
- Las 11 tareas del Hito 1 más la T20 están en `main`. Siguiente: definir identidad visual y escribir las órdenes del Hito 2 (socios, planes y pagos). Faltan 17 días para el límite del Hito 3 (2026-12-04).

## [2026-11-18] decision | Identidad visual «afiche de velada»
- Proceso creativo con la skill `impeccable`: lectura de las 31 referencias únicas de `Desktop\diseño` (afiches de MMA; atmósfera, no material), `PRODUCT.md` con 4 preguntas al fundador (recepción en la puerta como usuaria principal, marca madre con acento por rubro, canales: landing, visitas y redes, hay un logo pendiente de recibir), sorteo de dirección (degradado) y página de decisión.
- El fundador eligió «afiche de velada» sobre «cartel chicha» (el asignado) y el estándar del rubro. [[ADR-014-identidad-visual-afiche-de-velada]].
- Implementado por el director técnico e integrado en `main` (`2058786`): tokens, Archivo variable, `DESIGN.md`, `PRODUCT.md`, regla en `AGENTS.md`, login, encabezado, navegación y estados vacíos (sin tarjetas). Verificado en el navegador a 390 y 1280 px con un gimnasio temporal que se borró al terminar.
- Pendiente: integrar el logo del fundador; definir el acento de clínicas cuando se abra ese rubro.

## [2026-11-18] producto | Logo recibido: prompts para Gemini y orden T12
- El fundador entregó su logo (`Desktop\diseño\logos`): Minerva de perfil con casco alado, hueso sobre negro, la palabra MINERVA en serif clásica y el lema "Plataforma de gestión multicentro". Es un PNG hecho con IA, con arco, estrellas y líneas en el fondo; hay que limpiarlo.
- Coincide con la paleta de [[ADR-014-identidad-visual-afiche-de-velada]]. Regla: el isotipo es el ícono de la app; la palabra en serif solo en landing y redes.
- Prompts en `C:\Users\juice\Minerva-tareas\prompts\`: `gemini-1-logo-limpio.txt` (5 versiones limpias), `gemini-2-redes-y-landing.txt` (4 piezas de redes y la imagen de la landing, con lo que Minerva hace hoy y WhatsApp como "próximamente") y la orden [[T12-logo-e-iconos]] para Codex, que espera las imágenes limpias.

## [2026-11-18] producto | T12 integrada: logo en íconos y app
- Gemini CLI no genera imágenes; el director técnico limpió el logo con un script (umbral, apertura morfológica, componentes conexos) sin redibujarlo. 5 versiones en `Desktop/diseño/logos/limpios` y en `assets/marca/` del repo (`976e9c3`).
- [[T12-logo-e-iconos]] APROBADA (Codex) e integrada en `main` (`9e9cdab`). Corrección del director técnico en el script: maskable con la cabeza en el 60 % (Codex la dejaba en 36 %), íconos comunes con el isotipo al 78 % e isotipos de la interfaz transparentes para no tapar el grano del login.
- Typecheck, lint, 56 pruebas y build verdes. Pendiente: piezas de redes y landing con `gemini-2-redes-y-landing.txt` en la web de Gemini.

## [2026-11-18] producto | Órdenes del Hito 2
- [[hito-2-tareas]]: 4 tareas en serie. [[T13-tablas-nucleo]] (Codex) en lista; [[T14-servidor-nucleo]], [[T15-pantalla-planes]] y [[T16-pantallas-socios-pagos]] en borrador hasta que se integre la anterior.
- [[ADR-015-pagos-por-funcion-de-base]]: pagos solo por la función registrar_pago (atómica, fechas en SQL con prueba cruzada contra TypeScript). Se reemplaza POST /api/pagos por acciones de servidor.
- Lanzar la T13 autoriza a Codex a aplicar su migración en minerva-dev (como en la T04).

## [2026-11-18] producto | T13 integrada: tablas del núcleo
- [[T13-tablas-nucleo]] APROBADA (Codex) e integrada en `main` (`43bc227`): planes, socios y pagos con RLS, y `registrar_pago` según [[ADR-015-pagos-por-funcion-de-base]]. Migraciones aplicadas en minerva-dev.
- Corrección del director técnico en la limpieza de las pruebas. Quedan 8 cuentas de prueba `t04-` sueltas, sin gimnasio: el borrado lo frenó el control de permisos y queda para el fundador.
- [[T14-servidor-nucleo]] pasa a lista.

## [2026-11-18] producto | T14 integrada: capa de servidor del núcleo
- Borradas las 8 cuentas `t04-` sueltas de la T13, con OK del fundador. En auth quedan solo las 2 de la demo.
- [[T14-servidor-nucleo]] APROBADA (Codex) e integrada en `main` (`3917605`): Zod, funciones de datos, acciones de servidor y demo con 4 planes, 14 socios y 14 pagos.
- Pendiente para el Hito 3: búsqueda que ignore los acentos.
- [[T15-pantalla-planes]] pasa a lista (Antigravity).

## [2026-11-18] producto | T15 integrada: pantalla de planes
- [[T15-pantalla-planes]] APROBADA (Antigravity) e integrada en `main` (`68fcdf6`), con un ajuste de accesibilidad del director técnico.
- [[T16-pantallas-socios-pagos]] pasa a lista: carpeta y subcarpetas creadas.

## [2026-11-18] producto | Hito 2 terminado
- [[T16-pantallas-socios-pagos]] APROBADA (Antigravity) e integrada en `main` (`0822066`). Verificada con las pruebas de rutas y una prueba de humo contra el servidor de producción.
- **Hito 2 terminado** ([[hito-2-tareas]]): socios, planes y pagos con fechas en La Paz. Faltan 16 días para el límite del Hito 3 (2026-12-04).
- Siguiente: órdenes del Hito 3 (control de la puerta y panel del dueño), con búsqueda sin acentos.

## [2026-11-18] producto | Órdenes del Hito 3
- [[hito-3-tareas]]: 3 tareas en serie. [[T17-datos-puerta-y-panel]] (Codex) en lista; [[T18-pantalla-puerta]] y [[T19-panel-dueno]] (Antigravity) en borrador.
- Decisiones: los ingresos del mes salen de `resumen_panel`, que solo responde al dueño (el "403" del plan). La búsqueda de la puerta es `GET /api/socios/buscar`, porque busca mientras se escribe. La búsqueda ignora acentos con `unaccent` y una columna generada.
- Lanzar la T17 autoriza a Codex a aplicar su migración en minerva-dev.

## [2026-11-18] producto | Pedidos del fundador tras probar la app
- **Lista de socios dinámica:** ordenar por el que vence primero, filtros por estado con su cantidad y el plan de cada socio. Se sumó a [[T17-datos-puerta-y-panel]] (columna `plan_actual_id`, filtros y conteo) y a [[T18-pantalla-puerta]] (filtros y orden en `/socios`), antes de lanzar la T17.
- **Tienda del gimnasio** (suplementos y bebidas): guardada como idea en evaluación ([[tienda-del-gimnasio]]). Se suma la pregunta 9 a [[guion-visita]]; no se construye antes de las visitas.
- **Lentitud:** el modo desarrollo compila cada pantalla al abrirla y la PC tiene 3,4 GB de RAM. Se mide en modo producción en la verificación del Hito 3.

## [2026-11-18] producto | T17 integrada: datos de la puerta y el panel
- [[T17-datos-puerta-y-panel]] APROBADA (Codex) e integrada en `main` (`865c846`). La búsqueda ignora acentos, la lista de socios trae filtros, orden y plan actual, y el panel tiene `resumen_panel`.
- Corrección del director técnico: el proxy ya no redirige las rutas `/api/` al login.
- **Lentitud medida:** en modo producción, el login y la API responden en 0,01 a 0,03 s en la PC del fundador. Lo lento era el modo desarrollo.
- [[T18-pantalla-puerta]] pasa a lista (Antigravity).

## [2026-11-19] producto | T18 integrada: puerta y lista de socios con filtros
- [[T18-pantalla-puerta]] APROBADA (Antigravity) e integrada en `main` (`0b9e764`), con ajustes menores del director técnico.
- Velocidad medida: unos 0,6 s por pedido con sesión desde la PC, porque cada consulta a Supabase tarda unos 0,4 s. Recomendación: publicar en la región de São Paulo antes de las visitas ([[hito-3-tareas]]).
- [[T19-panel-dueno]] pasa a lista (Antigravity).

## [2026-11-19] producto | Hito 3 terminado: el MVP está listo para mostrar
- [[T19-panel-dueno]] APROBADA (Antigravity) e integrada en `main` (`ba34585`).
- **Hito 3 terminado** ([[hito-3-tareas]]), 15 días antes del límite del 2026-12-04. Los Hitos 1 a 3 del [[plan-construccion]] están completos.
- Siguiente: decidir el hosting y publicar la app ([[ADR-009-hosting-y-regla-comercial]]), ensayar la demo y salir a las 10 visitas.

## [2026-11-20] producto | Hosting, Excel y tiendas
- Hosting: el fundador averigua Vercel Hobby antes de decidir. Recomendación del director técnico: Vercel Pro en prueba gratis con región São Paulo, porque Hobby prohíbe el uso comercial.
- [[T21-exportar-pagos]] (Codex) en lista: CSV del mes desde el panel, solo para el dueño, con protección contra fórmulas inyectadas en las celdas.
- Idea nueva del fundador: [[catalogo-para-tiendas]] (catálogo, carrito, cupones, pedido por WhatsApp y panel con métricas). Propuesta: producto aparte, primero una demo, sin atrasar las visitas a gimnasios. Falta el enlace de Vorta Studio.
