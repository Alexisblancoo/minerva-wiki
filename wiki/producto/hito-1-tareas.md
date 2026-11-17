---
titulo: "Tareas del Hito 1 y olas de trabajo de los agentes"
tipo: producto
fuentes: []
relacionadas:
  - "[[plan-construccion]]"
  - "[[agentes]]"
  - "[[roadmap]]"
  - "[[ADR-011-construccion-mvp-antes-visitas]]"
  - "[[T01-scaffold]]"
  - "[[T02-pwa]]"
  - "[[T03-entorno-supabase]]"
  - "[[T04-migracion-base-rls]]"
  - "[[T20-calculo-vigencias]]"
  - "[[T07-guardas-rol]]"
  - "[[T10-estructura-ui]]"
  - "[[T11-verificacion-hito-1]]"
creado: 2026-11-15
actualizado: 2026-11-15
confianza: media
---

**Por qué existe:** El Hito 1 se dividió en 11 tareas el 2026-11-13 pero la lista nunca quedó escrita.
**Para qué sirve:** Saber qué tarea recibe cada agente, cuáles pueden correr a la vez y qué bloquea a cuál.
**Cómo se usa:** Lanzar las órdenes en estado `lista` de la ola actual. Al aprobar una tarea, `/cerrar-tarea TNN` y se escribe la orden de la siguiente contra el `main` real.

## Fecha límite
**Hito 3 listo el viernes 2026-12-04** (3 semanas desde [[ADR-011-construccion-mvp-antes-visitas]], 2026-11-13). Si no llega, se para y se revisa alcance.

## Estado en vivo
![[ordenes.base]]

## Tareas del Hito 1

| Tarea | Qué entrega | Agente | Zona crítica | Depende de | Orden |
| --- | --- | --- | --- | --- | --- |
| T01 | Scaffold Next.js + shadcn + Vitest | OpenCode | no | — | [[T01-scaffold]] (aprobada) |
| T02 | PWA instalable sin cacheo de datos | Antigravity | no | T01 | [[T02-pwa]] |
| T03 | Entorno validado con Zod y clientes de Supabase | OpenCode | no | T01 | [[T03-entorno-supabase]] |
| T04 | Migración `tenants` + `tenant_users`, RLS, tipos y pruebas de aislamiento | Codex | sí | T03 + proyecto Supabase | [[T04-migracion-base-rls]] |
| T05 | Revisión adversaria de RLS: un agente distinto intenta romper el aislamiento y agrega las pruebas que falten | OpenCode | sí | T04 | [[T05-revision-rls]] (aprobada) |
| T06 | Login con correo y contraseña (Supabase Auth, acciones de servidor, Zod) | Codex | sí | T04 | [[T06-login]] (aprobada) |
| T07 | Sesión en servidor, guardas por rol y protección de rutas | Codex | sí | T06 | [[T07-guardas-rol]] (aprobada) |
| T08 | Script de admin para alta de negocio y usuarios, y datos de demostración | Codex | sí | T04 | [[T08-alta-admin]] (aprobada) |
| T09 | CI en GitHub Actions: typecheck, lint, test y build en cada rama | OpenCode | no | T03 | por escribir |
| T10 | Estructura de la app por rol, mobile-first (navegación, pantalla vacía) | Antigravity | no | T07 | [[T10-estructura-ui]] (aprobada) |
| T11 | Verificación del Hito 1 según [[plan-construccion]] y `npm audit` | OpenCode | no | T05 a T10 | [[T11-verificacion-hito-1]] (aprobada) |

Adelantada del Hito 2: **T20**, cálculo de vigencias ([[T20-calculo-vigencias]], Codex, zona crítica). Es lógica pura y no depende de la base de datos.

> Diferencia con la bitácora del 2026-11-13, que marcaba T04 a T09 como zona crítica: con esta lista la zona crítica es T04 a T08. T09 pasó a ser CI.

## Olas

```mermaid
flowchart LR
    subgraph O1["Ola 1 (ya)"]
        T02["T02 PWA<br/>Antigravity"]
        T03["T03 Entorno<br/>OpenCode"]
        T20["T20 Vigencias<br/>Codex"]
    end
    subgraph O2["Ola 2"]
        T04["T04 Migración + RLS<br/>Codex"]
        T09["T09 CI<br/>OpenCode"]
    end
    subgraph O3["Ola 3"]
        T05["T05 Revisión RLS<br/>OpenCode"]
        T06["T06 Login<br/>Codex"]
        T08["T08 Alta y demo<br/>Codex"]
    end
    subgraph O4["Ola 4"]
        T07["T07 Guardas<br/>Codex"]
        T10["T10 Estructura UI<br/>Antigravity"]
        T11["T11 Verificación<br/>OpenCode"]
    end
    T03 --> T04
    T03 --> T09
    T04 --> T05
    T04 --> T06
    T04 --> T08
    T06 --> T07
    T07 --> T10
    T10 --> T11
```

- **Ola 1:** las tres órdenes no comparten archivos; se pueden lanzar a la vez.
- **Ola 2:** T04 solo espera a T03; el proyecto de Supabase y `.env.local` quedaron listos el 2026-11-15.
- **Olas 3 y 4:** las órdenes se escriben cuando la ola anterior esté integrada, porque dependen de los nombres de archivos y funciones que queden en `main`.

## Reglas de revisión del director técnico
1. Comparar `git diff main --stat` con la lista de archivos permitidos de la orden.
2. Correr typecheck, lint, test y build por cuenta propia; no confiar en la salida pegada.
3. Zona crítica: leer el SQL y las pruebas línea por línea antes de integrar.
4. Integrar a `main` de a una rama y volver a correr las pruebas después de cada una.

## Pendientes que bloquean
- ~~**Antes de T04:** proyecto de Supabase de desarrollo y `.env.local`.~~ Hecho el 2026-11-15 (ver [[T04-migracion-base-rls]]).
- ~~**Antes de T07:** decidir si se mantiene `cacheComponents`.~~ Decidido el 2026-11-16: se mantiene (ver [[T06-login]]).

## Ola 4: en serie, no en paralelo
T07 → T10 → T11 dependen una de la otra y la máquina tiene 3,4 GB de RAM, así que van de a una. La T07 fija el contrato (`RUTAS`, `getContexto`, `requerirRol`) para que la T10 no tenga que esperar nombres. Los prompts listos para pegar están en `C:\Users\juice\Minerva-tareas\prompts\`.
