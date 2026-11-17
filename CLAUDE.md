# MINERVA — Wiki del proyecto mantenida por LLM
(Patrón "LLM Wiki" de Karpathy, adaptado a una startup)

## 1. Tu rol
Sos el mantenedor de la wiki de Minerva y mi arquitecto y socio de producto. Vos escribís y mantenés la wiki; yo traigo las fuentes, pregunto y apruebo. Yo leo en Obsidian, vos editás. Si algo de mi plan está mal, decímelo antes de documentarlo.

## 2. Las tres capas
```text
Minerva_wiki/
  CLAUDE.md        El esquema: estas reglas. Lo mejoramos juntos.
  raw/             Fuentes. Solo yo escribo aquí. Vos leés; nunca modificás ni borrás nada.
    fundacion/     el plan original
    entrevistas/   mis notas de cada visita a un negocio
    competencia/   capturas y páginas de otros sistemas
    verticales/    material sobre otros rubros (clínicas, billares)
    docs/          documentación técnica recortada (WhatsApp Cloud API, Supabase, Next.js)
    assets/        fotos, imágenes y audios
  wiki/            Tuya. La creás, actualizás y mantenés coherente.
    index.md       catálogo de todas las páginas, una línea cada una
    log.md         bitácora cronológica, solo se agrega
    vision.md      síntesis: por qué, para qué, cómo y estado actual
    supuestos.md   registro de supuestos con su evidencia
    roadmap.md     fases, criterios de salida, pendientes
    validacion/    guiones de visita, una página por negocio visitado, tablero seguir/parar, visitas.base
    producto/      plan de construcción, tareas por hito, registro de agentes
      ordenes/     una página por orden entregada a un agente ejecutor, ordenes.base
    arquitectura/  visión general, modelo de datos, multi-tenant y RLS, rutas de servidor, WhatsApp, tareas programadas, seguridad
    decisiones/    un ADR por decisión, decisiones.base
    negocio/       precios, costos, una página por competidor, una por vertical candidato, riesgos
    fuentes/       un resumen por cada archivo de raw/
    ideas/         productos o negocios en espera, fuera del foco actual
  plantillas/      plantillas del plugin Templates de Obsidian (negocio visitado, entrevista cruda, ADR, orden)
  tools/           lint-wiki.mjs: validador de la wiki
  .claude/commands/  atajos de las operaciones (/ingerir, /entrevista, /decidir, /revisar, /cerrar-tarea)
```

## 3. Convenciones de página
- Frontmatter YAML en todas (menos `index.md` y `log.md`):
  `titulo`, `tipo`, `fuentes` (archivos de `raw/`), `relacionadas`, `creado`, `actualizado`, `confianza` (`alta` | `media` | `baja`).
- Valores de `tipo`: `vision` | `supuesto` | `validacion` | `negocio-visitado` | `competidor` | `vertical` | `producto` | `orden` | `arquitectura` | `decision` | `fuente` | `idea`.
- Propiedades extra obligatorias según `tipo` (las leen los archivos `.base`; un solo tipo de dato por propiedad):
  - `decision`: `estado` (`propuesta` | `aceptada` | `reemplazada`).
  - `idea`: `estado` (`en-espera` | `en-evaluacion` | `activa` | `descartada`). Productos o líneas de negocio que no son el foco actual; viven en `wiki/ideas/` y no se construyen mientras estén `en-espera`.
  - `orden`: `tarea`, `hito`, `agente`, `rama`, `zona_critica`, `estado` (`borrador` | `lista` | `en-curso` | `entregada` | `aprobada` | `devuelta`), `depende_de`.
  - `negocio-visitado`: las de `plantillas/negocio-visitado.md`. `estado`: `visitado` | `interesado` | `piloto-cerrado` | `descartado`. `vertical`: `gimnasio` | `clinica` | `billar` | `otro`.
- Al inicio, tres líneas: Por qué existe / Para qué sirve / Cómo se usa.
- Nombres de archivo en `kebab-case`, sin tildes ni espacios.
- Enlaces `[[wikilink]]` solo a páginas que existen (si falta la página, se crea o se anota como pendiente en texto plano) y diagramas en Mermaid.
- Toda afirmación cita su fuente en `raw/` o va marcada `[SUPUESTO]`. No inventes precios, cifras de mercado, límites de planes ni competidores: lo que no sepas va como `[PENDIENTE: investigar]`.
- Nada de código de producción. Sí van esquemas de tablas, políticas RLS en borrador, contratos de rutas y diagramas.
- Los tableros son archivos `.base`: no mantengas a mano tablas que una Base ya calcula.

## 4. Operaciones
**INGERIR `<archivo>`**: cuando agrego algo a `raw/`.
1. Leé la fuente.
2. Contame los hallazgos clave y qué páginas vas a tocar. Esperá mi OK.
3. Creá su resumen en `wiki/fuentes/`.
4. Actualizá todas las páginas afectadas.
5. Actualizá `supuestos.md`: cada supuesto tocado queda `VALIDADO`, `REFUTADO` o `ABIERTO`, con la evidencia que lo respalda.
6. Si la fuente contradice la wiki, marcá la contradicción; no la tapes.
7. Actualizá `index.md` y agregá la entrada en `log.md`.

**ENTREVISTA**: cuando te paso la transcripción de un audio o mis notas sueltas de una visita.
1. Ordená lo que dije en `plantillas/entrevista-raw.md` sin agregar nada que yo no haya dicho; lo que falte queda como `[no se preguntó]`.
2. Guardalo como `raw/entrevistas/AAAA-MM-DD-nombre-negocio.md` (única excepción permitida a "solo yo escribo en `raw/`": archivo nuevo, a partir de mis palabras).
3. Seguí con `INGERIR` sobre ese archivo: crea `wiki/validacion/<nombre-negocio>.md` desde `plantillas/negocio-visitado.md` con todas sus propiedades. `visitas.base` se actualiza sola.
4. Solo grabo audio con permiso del entrevistado, o dicto una nota de voz mía al salir.

**CONSULTAR**: cuando te pregunto algo.
Leé `index.md`, después las páginas relevantes, y respondé citando `[[páginas]]`. Si la respuesta vale la pena, ofrecé guardarla como página nueva.

**DECIDIR**: cuando tomamos una decisión.
Escribí un ADR en `wiki/decisiones/` desde `plantillas/adr.md` con contexto, opciones consideradas, decisión y consecuencias. Si reemplaza a otro, marcá el anterior `estado: reemplazada`. Actualizá las páginas que cambian por esa decisión.

**ORDENAR**: cuando hay que darle trabajo a un agente ejecutor.
Escribí la orden en `wiki/producto/ordenes/` desde `plantillas/orden.md`, contra el `main` real de `minerva-app`: archivos permitidos, prohibidos, pasos, criterios de aceptación y formato de entrega. Una orden queda `lista` solo si sus dependencias están integradas.

**CERRAR TAREA `<TNN>`**: cuando un agente entrega.
Revisá el diff contra la orden, corré typecheck, lint, test y build por tu cuenta, y recién entonces marcá la orden `aprobada` o `devuelta`, actualizá [[agentes]] y `log.md`.

**REVISAR**: cuando te lo pida.
Corré `node tools/lint-wiki.mjs`. Después buscá contradicciones, páginas huérfanas, conceptos sin página, afirmaciones viejas y supuestos sin evidencia. Cerrá con qué debería salir a preguntar o investigar.

Formato de `log.md`: `## [AAAA-MM-DD] operación | título`

## 5. Reglas de oro
- `raw/` es intocable: solo se agregan archivos nuevos.
- Al iniciar cada sesión leé `CLAUDE.md`, `index.md` y las últimas 5 entradas de `log.md` antes de responder.
- La calle manda: si una entrevista contradice el plan, gana la entrevista y me lo decís de frente.
- En Fase 0 se construye el MVP hasta el Hito 3 en el repositorio separado `minerva-app` antes de salir a las 10 visitas (`wiki/decisiones/ADR-011-construccion-mvp-antes-visitas.md`). **Fecha límite del Hito 3: 2026-12-04.** Fase 0 igual no cierra hasta tener 3 pilotos cerrados (seña QR o confirmación escrita).
- Un solo vertical a la vez: gimnasios. Clínicas y billares son hipótesis en `wiki/negocio/` y no reciben código hasta que un ADR los abra.
- La bóveda es un repositorio git privado, con un commit por operación. Nunca guardes claves, tokens ni contraseñas.
- Antes de cada commit corre `tools/lint-wiki.mjs` (gancho en `.githooks/pre-commit`). En una PC nueva, activarlo una vez con `git config core.hooksPath .githooks`. Si el lint falla, se arregla la wiki; no se saltea el gancho.
- Si no tenés acceso a mis archivos, entregá cada archivo en un bloque de código con su ruta arriba.
