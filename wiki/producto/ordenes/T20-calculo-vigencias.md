---
titulo: "Orden T20: Cálculo de vigencias y estado del socio"
tipo: orden
tarea: T20
hito: 2
agente: Codex
rama: tarea/20-calculo-vigencias
zona_critica: true
estado: aprobada
depende_de: [T01]
fuentes: []
relacionadas:
  - "[[hito-1-tareas]]"
  - "[[agentes]]"
  - "[[ADR-012-regla-de-vigencias-y-renovacion]]"
  - "[[ADR-007-zona-horaria-utc-la-paz]]"
  - "[[modelo-datos]]"
creado: 2026-11-15
actualizado: 2026-11-15
confianza: alta
---

**Por qué existe:** Guarda la orden exacta entregada al ejecutor de la T20.
**Para qué sirve:** Trazabilidad: revisar la entrega contra lo que se pidió.
**Cómo se usa:** Copiar el bloque a Codex. Es del Hito 2 pero se adelanta porque es lógica pura sin base de datos y puede correr en paralelo con [[T02-pwa]] y [[T03-entorno-supabase]]. Al cerrar, `/cerrar-tarea T20`.

````
# ORDEN T20 — Cálculo de vigencias y estado del socio (lógica pura)

AGENTE: Codex. ZONA CRÍTICA: cálculo de vencimientos. Pruebas
obligatorias.
RAMA: tarea/20-calculo-vigencias (YA CREADA por el director técnico)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\20-calculo-vigencias
(abrí ESA carpeta, no C:\Users\juice\Minerva: ahí trabaja otro
agente). Ya está parada en la rama y con `npm ci` hecho. Leé
AGENTS.md primero.

## Git en esta tarea
- No crees ni cambies ramas. Nada de pull, push ni merge.
- Si tu sandbox te deja escribir en .git, hacé commits chicos (el de
  pruebas antes que el de implementación).
- Si un commit falla por permisos, NO reintentes con bypass:
  dejá los cambios sin commitear, anotalo en la entrega y seguí.
  El director técnico hace los commits.

## Objetivo
Un módulo de funciones puras, sin base de datos, sin red y sin
dependencias, que calcule: la fecha de hoy en Bolivia, el período
de vigencia de un pago y el estado de un socio (al día o vencido).
Escribí las pruebas ANTES que la implementación.

## Contexto (decisiones ya tomadas, no las cambies)
- ADR-007: se persiste en UTC; toda la lógica de vigencias usa la
  fecha calendario de America/La_Paz (UTC-4, sin horario de verano).
- ADR-012, regla de vigencias:
  1. Un plan dura `cantidad` de `unidad`, con unidad "dias" o
     "meses". Cantidad entera mayor que 0.
  2. Meses calendario: se conserva el número de día; si el mes
     destino no lo tiene, se recorta al último día del mes
     (2027-01-31 + 1 mes = 2027-02-28; 2028-01-31 + 1 mes =
     2028-02-29).
  3. fechaVencimiento = fechaInicio + duración. El socio está al
     día mientras hoy <= fechaVencimiento (vencimiento inclusivo).
  4. Renovación: si paga al día (hoy <= vencimiento actual), el
     nuevo período empieza en el vencimiento actual. Si paga
     vencido o nunca pagó, empieza hoy.
- Las fechas de vigencia son texto "AAAA-MM-DD". Prohibido depender
  de la zona horaria de la máquina: las pruebas deben pasar igual
  con TZ=UTC y con TZ=Asia/Tokyo.

## Archivos que podés crear o tocar
- src/lib/vigencia/fecha.ts
- src/lib/vigencia/fecha.test.ts
- src/lib/vigencia/vigencia.ts
- src/lib/vigencia/vigencia.test.ts
- src/lib/vigencia/index.ts

## Archivos y acciones PROHIBIDOS
- NO tocar package.json ni package-lock.json: cero dependencias
  (ni date-fns, ni dayjs, ni zod en esta tarea).
- NO tocar nada fuera de src/lib/vigencia/.
- NO usar `new Date()` sin argumento ni `Date.now()` dentro de las
  funciones: "ahora" siempre entra como parámetro.
- NO usar getDate/getMonth/getFullYear ni otros métodos de hora
  local. Solo métodos UTC o Intl con timeZone explícito.
- NO usar `any`, `as any` ni `// @ts-ignore`.

## Contrato (nombres exactos)
```ts
export type FechaISO = string; // "AAAA-MM-DD"
export type Duracion = { unidad: "dias" | "meses"; cantidad: number };

// fecha.ts
export function esFechaISO(valor: string): valor is FechaISO;
export function hoyEnLaPaz(ahora: Date): FechaISO;
export function sumarDuracion(fecha: FechaISO, d: Duracion): FechaISO;
export function diasEntre(desde: FechaISO, hasta: FechaISO): number;

// vigencia.ts
export function calcularVigencia(entrada: {
  hoy: FechaISO;
  vencimientoActual: FechaISO | null;
  duracion: Duracion;
}): { fechaInicio: FechaISO; fechaVencimiento: FechaISO };

export type EstadoSocio =
  | { estado: "sin_pago" }
  | { estado: "al_dia"; diasRestantes: number }
  | { estado: "vencido"; diasAtraso: number };

export function estadoDelSocio(entrada: {
  hoy: FechaISO;
  vencimiento: FechaISO | null;
}): EstadoSocio;
```
- `esFechaISO` rechaza formatos distintos y fechas imposibles
  ("2027-02-30", "2027-13-01").
- Entradas inválidas (fecha mal formada, cantidad 0, negativa o no
  entera) lanzan RangeError con mensaje en español.
- `diasRestantes` es 0 el mismo día del vencimiento.
  `diasAtraso` es 1 el día siguiente.

## Pasos
1. Confirmá con `git branch --show-current` que estás en
   tarea/20-calculo-vigencias.
2. Escribí primero los dos archivos de prueba con todos los casos
   de abajo. Corré `npm run test` y confirmá que fallan.
3. Implementá hasta que pasen. Commits chicos en español e
   imperativo. NO push, NO merge a main.

## Casos de prueba obligatorios
hoyEnLaPaz:
- 2026-11-16T02:00:00Z (22:00 del 15 en Bolivia) -> "2026-11-15".
- 2026-11-16T03:59:59Z -> "2026-11-15".
- 2026-11-16T04:00:00Z -> "2026-11-16".
- 2027-01-01T03:00:00Z -> "2026-12-31" (cambio de año).
sumarDuracion:
- "2026-11-15" + 1 mes -> "2026-12-15".
- "2026-12-15" + 1 mes -> "2027-01-15".
- "2027-01-31" + 1 mes -> "2027-02-28".
- "2028-01-31" + 1 mes -> "2028-02-29".
- "2027-01-31" + 3 meses -> "2027-04-30".
- "2026-11-30" + 3 meses -> "2027-02-28".
- "2026-12-25" + 7 dias -> "2027-01-01".
- "2028-02-28" + 1 dias -> "2028-02-29".
- cantidad 0, -1 y 1.5 -> RangeError.
- fecha "2027-02-30" -> RangeError.
diasEntre:
- mismo día -> 0; día siguiente -> 1; hacia atrás -> negativo.
calcularVigencia (duración 1 mes salvo que se indique):
- Primer pago (vencimientoActual null), hoy "2026-11-15" ->
  inicio "2026-11-15", vencimiento "2026-12-15".
- Paga antes de vencer: hoy "2026-12-10", vencimientoActual
  "2026-12-15" -> inicio "2026-12-15", vencimiento "2027-01-15".
- Paga el mismo día que vence: hoy "2026-12-15", vencimientoActual
  "2026-12-15" -> inicio "2026-12-15", vencimiento "2027-01-15".
- Paga vencido: hoy "2026-12-20", vencimientoActual "2026-12-15"
  -> inicio "2026-12-20", vencimiento "2027-01-20".
- Plan de 15 dias, primer pago, hoy "2026-11-20" -> vencimiento
  "2026-12-05".
estadoDelSocio:
- vencimiento null -> sin_pago.
- hoy "2026-12-15", vencimiento "2026-12-15" -> al_dia, 0.
- hoy "2026-12-10", vencimiento "2026-12-15" -> al_dia, 5.
- hoy "2026-12-16", vencimiento "2026-12-15" -> vencido, 1.
Integración de las dos piezas:
- Pago registrado a las 22:00 de Bolivia: con ahora =
  2026-11-16T02:00:00Z, `calcularVigencia({ hoy: hoyEnLaPaz(ahora),
  ... })` da inicio "2026-11-15", no "2026-11-16".

## Criterios de aceptación (corré cada uno y pegá la salida)
1. `npm run typecheck` -> sin errores.
2. `npm run lint` -> sin errores.
3. `npm run test` -> pasan todos.
4. Las mismas pruebas con otra zona horaria. En PowerShell:
   `$env:TZ="Asia/Tokyo"; npm run test; $env:TZ="UTC"; npm run test;
   Remove-Item Env:TZ` -> pasan las dos veces.
5. `git diff main --stat` (más `git status --short` si no pudiste
   commitear) -> solo archivos de src/lib/vigencia/.
6. `git branch --show-current` -> tarea/20-calculo-vigencias.

## Entrega (pegame esto de vuelta)
- Rama usada y `git log --oneline main..HEAD` (el commit de pruebas
  debe ir antes que el de implementación).
- Salida literal de los criterios 1 a 5.
- Cualquier caso borde que hayas encontrado y no esté en la lista.
- Qué NO pudiste hacer o qué decidiste distinto a la orden y por qué.
````
