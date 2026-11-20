---
titulo: "Orden T21: Exportar los pagos del mes a Excel"
tipo: orden
tarea: T21
hito: 3
agente: Codex
rama: tarea/21-exportar-pagos
zona_critica: true
estado: lista
depende_de: [T19]
fuentes: []
relacionadas:
  - "[[hito-3-tareas]]"
  - "[[T19-panel-dueno]]"
  - "[[asistente-contable-ia]]"
creado: 2026-11-20
actualizado: 2026-11-20
confianza: media
---

**Por qué existe:** El dueño necesita pasarle a su contador los cobros del mes. Es la semilla de [[asistente-contable-ia]]: primero los datos ordenados, después la inteligencia.
**Para qué sirve:** El dueño baja desde el panel un archivo que abre en Excel con todos los pagos del mes, en hora de La Paz y con el total.
**Cómo se usa:** El fundador la lanza con Codex (comando al final). No tiene migraciones. Al cerrar, `/cerrar-tarea T21`.

> **Decisión al escribirla:**
> - **CSV, no .xlsx.** Excel lo abre igual y no hace falta agregar una librería. Va separado por punto y coma y con BOM UTF-8, que es lo que espera el Excel en español para leer bien los acentos.
> - **Solo el dueño puede exportar**, igual que el panel con los ingresos.
> - **Protección contra fórmulas inyectadas en las celdas:** si un socio se llama "=HYPERLINK(...)", la celda va escapada para que Excel no la ejecute.

````
# ORDEN T21 — Exportar los pagos del mes a Excel

AGENTE: Codex. ZONA CRÍTICA: sí (datos de ingresos y permisos). Pruebas obligatorias.
RAMA: tarea/21-exportar-pagos (YA CREADA por el director técnico)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\21-exportar-pagos
(ya tiene .env.local y node_modules). No toques otras carpetas.
Leé AGENTS.md, DESIGN.md, src/lib/pagos/, src/lib/datos/,
src/app/api/socios/buscar/route.ts (patrón de API con sesión),
src/app/(app)/panel/page.tsx y src/lib/vigencia/ primero.
En PowerShell usá npm.cmd y npx.cmd. Poca RAM: un comando pesado a la vez.

## Codificación y estilo (obligatorio)
- Creá y editá archivos SOLO con apply_patch. Nunca escribas archivos desde PowerShell.
- UNA instrucción por línea. Código legible: lo leen otros agentes.

## 1. Lógica pura: src/lib/pagos/exportar.ts
- export function rangoDelMes(mes: string): { desdeUtc: string; hastaUtc: string }
  mes en formato "AAAA-MM" (validalo; inválido -> RangeError). Bolivia es
  UTC-4 todo el año (sin horario de verano): el mes va desde
  "AAAA-MM-01T04:00:00.000Z" hasta el día 1 del mes siguiente a las 04:00Z
  (exclusivo). Diciembre pasa al año siguiente.
- export function mesActualEnLaPaz(ahora: Date): string -> "AAAA-MM" con hoyEnLaPaz.
- export function celdaSegura(valor: string): string
  1) Si empieza con = + - @ tabulación o retorno de carro, le antepone
     un apóstrofo ('), para que Excel no lo ejecute como fórmula.
  2) Si contiene ; " o saltos de línea, la envuelve entre comillas
     dobles y duplica las comillas internas.
- export function armarCsvPagos(filas: FilaExportable[], mes: string): string
  export type FilaExportable = { paidAt: string; socioNombre: string;
    documento: string | null; planNombre: string; montoBs: number;
    metodo: string; fechaInicio: string; fechaVencimiento: string };
  - Empieza con el BOM "\uFEFF". Separador ";" y fin de línea "\r\n".
  - Encabezado: Fecha de pago;Socio;CI;Plan;Monto (Bs);Método;Desde;Hasta
  - Fecha de pago "DD/MM/AAAA HH:mm" en America/La_Paz. Desde y Hasta "DD/MM/AAAA".
  - Monto con coma decimal y 2 decimales, sin separador de miles ("1250,50").
  - Método con la etiqueta de METODOS_PAGO (Efectivo, QR...).
  - Ordenado por fecha de pago, el más viejo primero.
  - Al final, una línea vacía y la línea "Total;;;;<suma>;;;" con
    "<N> pagos" en la columna Socio: "Total;<N> pagos;;;<suma>;;;".
  - TODA celda de texto pasa por celdaSegura.

## 2. Datos: src/lib/pagos/datos.ts (agregá, no cambies lo existente)
- export async function listarPagosDelMes(s, mes: string): Promise<Resultado<FilaExportable[]>>
  pagos con paid_at >= desdeUtc y < hastaUtc, con socios(nombre_completo,
  documento) y planes(nombre). Sin límite (un gimnasio tiene cientos por mes).

## 3. API: GET /api/pagos/exportar?mes=AAAA-MM
src/app/api/pagos/exportar/route.ts:
- getContexto(): sin sesión -> 401 JSON { error: "sesion" }; sin membresía
  o rol distinto de "dueno" -> 403 JSON { error: "permiso" }.
- mes ausente -> mes actual en La Paz; mes con formato inválido -> 400
  JSON { error: "mes" }.
- 200 con el CSV: Content-Type "text/csv; charset=utf-8",
  Content-Disposition `attachment; filename="minerva-pagos-AAAA-MM.csv"`,
  Cache-Control "no-store".
- Error de datos -> 500 JSON { error: "servicio" }.

## 4. Botón en el panel: src/app/(app)/panel/page.tsx
Al final de la página, antes de "Activos: N socios", un enlace con
aspecto de Button variant="outline" (44 px, ancho completo en el celular):
"Descargar pagos de <Mes>" (el mes de resumen.hoy), con href a
/api/pagos/exportar?mes=AAAA-MM y el atributo download. Debajo, en
text-sm text-muted-foreground: "Se abre en Excel. Sirve para tu contador."
No cambies nada más del panel.

## Pruebas
- Unitarias (src/lib/pagos/exportar.test.ts):
  - rangoDelMes de noviembre y de diciembre (cambio de año); mes inválido.
  - Un pago del 30/11 a las 22:00 en La Paz ("2026-12-01T02:00:00Z") cae
    en noviembre.
  - celdaSegura con =, +, -, @, ; y comillas.
  - armarCsvPagos: BOM, encabezado, coma decimal, fecha en La Paz,
    etiqueta del método, orden, total y cantidad; sin pagos -> encabezado
    y "Total;0 pagos;;;0,00;;;".
- Integración (tests/integration/exportar-pagos.test.ts, con createFixture(),
  prefijo "t21-" y limpieza): listarPagosDelMes trae los pagos del mes del
  gimnasio propio (incluido el borde de las 22:00) y nunca los de B.
- Del permiso de la API (dueño sí, recepción 403) se encarga el director
  técnico contra el servidor; no hace falta prueba de ruta.

## Archivos que podés crear o tocar
src/lib/pagos/exportar.ts, src/lib/pagos/exportar.test.ts,
src/lib/pagos/datos.ts (solo agregar), src/app/api/pagos/exportar/route.ts,
src/app/(app)/panel/page.tsx (solo el botón), tests/integration/exportar-pagos.test.ts.

## PROHIBIDO
- Migraciones, src/lib/auth, proxy.ts, package.json (sin librerías nuevas),
  otras páginas.
- La service role fuera de las pruebas. any, // @ts-ignore. Push o merge.

## Criterios de aceptación (corré cada uno y pegá la salida literal)
1. `npm.cmd run typecheck` -> sin errores.
2. `npm.cmd run lint` -> sin errores ni avisos.
3. `npm.cmd run test` -> pasan todos.
4. `npm.cmd run test:integration` -> pasan todos, dos veces seguidas.
5. `npm.cmd run build` -> éxito, con /api/pagos/exportar.
6. Codificación:
   `node -e "const fs=require('fs');const {execSync}=require('child_process');const fl=execSync('git ls-files -m -o --exclude-standard',{encoding:'utf8'}).split(/\r?\n/).filter(f=>f&&/\.(ts|tsx|md|json|sql)$/.test(f));const malos=fl.filter(f=>{const t=fs.readFileSync(f,'utf8').replace(/https?:\/\/\S+/g,'');return t.includes('\uFFFD')||/[a-zA-Z]\?[a-z]/.test(t.replace(/\?\?|\?\.|\? /g,''))});console.log(malos.length?'MAL: '+malos.join(', '):'OK: '+fl.length+' archivos')"`
   -> OK.
7. Sin residuos: con admin, 0 socios "t21-" y la misma cantidad de usuarios
   de auth que al empezar.
8. `git status --short` -> solo archivos permitidos.

## Git
Si tu sandbox no te deja escribir en .git, dejá todo sin commitear y
anotalo. El director técnico commitea.

## Entrega (pegame esto de vuelta)
- Salida literal de los criterios 1 a 8.
- Un ejemplo del CSV generado en la prueba (3 líneas alcanzan).
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````

## Comando para lanzarla (PowerShell)
```powershell
Get-Content -Raw -Encoding utf8 "C:\Users\juice\Minerva-tareas\prompts\T21.txt" | codex exec -C "C:\Users\juice\Minerva-tareas\21-exportar-pagos" -s workspace-write -c sandbox_workspace_write.network_access=true --add-dir "C:\Users\juice\AppData\Local\npm-cache" -
```
