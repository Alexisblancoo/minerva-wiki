---
titulo: "Tareas del Hito 2: socios, planes y pagos"
tipo: producto
fuentes: []
relacionadas:
  - "[[plan-construccion]]"
  - "[[hito-1-tareas]]"
  - "[[agentes]]"
  - "[[T13-tablas-nucleo]]"
  - "[[T14-servidor-nucleo]]"
  - "[[T15-pantalla-planes]]"
  - "[[T16-pantallas-socios-pagos]]"
  - "[[ADR-015-pagos-por-funcion-de-base]]"
creado: 2026-11-18
actualizado: 2026-11-18
confianza: media
---

**Por qué existe:** El Hito 2 de [[plan-construccion]] dividido en tareas, con agente, orden y dependencias.
**Para qué sirve:** Saber qué se lanza ahora y qué espera a qué.
**Cómo se usa:** Las tareas van **en serie**, por la RAM de la máquina y porque cada una usa lo que deja la anterior. La orden siguiente pasa a `lista` cuando la anterior está integrada en `main`.

## Fecha límite
Hito 3 listo el **2026-12-04**. Meta del Hito 2: integrado el **2026-11-23**, para dejar 11 días al Hito 3.

## Tareas

| Tarea | Qué entrega | Agente | Zona crítica | Depende de | Orden |
| --- | --- | --- | --- | --- | --- |
| T13 | Tablas `planes`, `socios`, `pagos`, RLS y función `registrar_pago`, con pruebas | Codex | sí | T04, T20 | [[T13-tablas-nucleo]] |
| T14 | Zod, funciones de datos, acciones de servidor y demo con socios y pagos | Codex | sí | T13 | [[T14-servidor-nucleo]] |
| T15 | Pantalla de planes del dueño (`/ajustes/planes`) | Antigravity | no | T14 | [[T15-pantalla-planes]] |
| T16 | Socios (lista, búsqueda, ficha, alta, edición, baja), registrar pago y lista de pagos | Antigravity | no | T15 | [[T16-pantallas-socios-pagos]] |

```mermaid
flowchart LR
    T13["T13 Tablas<br/>Codex"] --> T14["T14 Servidor<br/>Codex"] --> T15["T15 Planes<br/>Antigravity"] --> T16["T16 Socios y pagos<br/>Antigravity"]
```

## Verificación del Hito 2 (al cerrar la T16)
- Pago registrado a las 22:00 de Bolivia: las fechas caen en el día de La Paz (prueba `hoy_la_paz` de la T13 más una prueba real en la app).
- Recepción crea socios y registra pagos; no puede crear planes (la pantalla la redirige y la base rechaza la escritura).
- Demo cargada para las visitas con `npm run admin:demo -- --reset`.
