---
titulo: "Orden T12: Logo de Minerva, íconos de la PWA y marca en la app"
tipo: orden
tarea: T12
hito: 1
agente: Codex
rama: tarea/12-logo-e-iconos
zona_critica: false
estado: borrador
depende_de: [T10]
fuentes: []
relacionadas:
  - "[[ADR-014-identidad-visual-afiche-de-velada]]"
  - "[[T02-pwa]]"
  - "[[T10-estructura-ui]]"
  - "[[agentes]]"
creado: 2026-11-18
actualizado: 2026-11-18
confianza: media
---

**Por qué existe:** El fundador tiene un logo (Minerva de perfil con casco alado, hecho con IA, en PNG con fondo decorado). Hay que limpiarlo y llevarlo a los íconos de la PWA, la pestaña del navegador, el encabezado y el login.
**Para qué sirve:** Que la app instalada en el celular y el login muestren la marca real en lugar de los íconos genéricos de la T02.
**Cómo se usa:** Paso 1, el fundador genera las 5 versiones limpias con Gemini (`C:\Users\juice\Minerva-tareas\prompts\gemini-1-logo-limpio.txt`) y las guarda en `C:\Users\juice\OneDrive\Desktop\diseño\logos\limpios\`. Paso 2, el director técnico las revisa, crea el worktree, copia las imágenes a `assets/marca/` y pasa esta orden a `lista`. Paso 3, el fundador la lanza con Codex.

> **Decisión al escribirla:** el isotipo (la cabeza) es el ícono de la app y acompaña a la marca en el encabezado y el login. El logotipo con la palabra MINERVA en serif se reserva para la landing y las redes; dentro de la app, "Minerva" sigue en el rótulo de Archivo ([[ADR-014-identidad-visual-afiche-de-velada]]).

````
# ORDEN T12 — Logo de Minerva, íconos de la PWA y marca en la app

AGENTE: Codex. ZONA CRÍTICA: no. No toques autenticación ni datos.
RAMA: tarea/12-logo-e-iconos (YA CREADA por el director técnico)
DIRECTORIO DE TRABAJO: C:\Users\juice\Minerva-tareas\12-logo-e-iconos
(ya tiene node_modules y las imágenes fuente en assets/marca/).
Leé AGENTS.md, DESIGN.md y PRODUCT.md primero. En PowerShell usá
npm.cmd y npx.cmd. Poca RAM: un comando pesado a la vez.

## Codificación (obligatorio)
Creá y editá archivos SOLO con apply_patch. Nunca escribas archivos
de texto desde PowerShell. Las imágenes las genera el script.

## Imágenes fuente (ya están, NO las modifiques)
assets/marca/isotipo-hueso-sobre-tinta.png   (1024², cabeza hueso, fondo tinta)
assets/marca/isotipo-tinta-sobre-hueso.png   (1024², invertido)
assets/marca/isotipo-simple.png              (1024², versión para 32 px)
assets/marca/logotipo-horizontal-hueso.png   (2048x640)
assets/marca/logotipo-horizontal-tinta.png   (2048x640)
Colores del tema: hueso #ECE7DF, tinta #131110.

## Objetivo
1. Un script que genere todas las imágenes derivadas desde esas
   fuentes, para poder regenerarlas si el logo cambia.
2. Íconos de la PWA, ícono de pestaña y de iPhone con el isotipo.
3. El isotipo en el encabezado de la app y en el login.

## Script: scripts/marca/generar-imagenes.mjs
- Usa `sharp`. Agregalo a devDependencies con la versión EXACTA ya
  instalada ("sharp": "0.35.5"); no cambies ninguna otra dependencia.
- Agregá a package.json el script "marca:imagenes":
  "node scripts/marca/generar-imagenes.mjs".
- Genera (sobrescribiendo):
  - public/icons/icon-192.png y public/icons/icon-512.png desde
    isotipo-hueso-sobre-tinta.png.
  - public/icons/icon-maskable-512.png: igual, pero la cabeza dentro
    del 60 % central (zona segura del recorte circular); rellená con
    tinta #131110 lo que falte.
  - src/app/icon.png (48x48) desde isotipo-simple.png.
  - src/app/apple-icon.png (180x180) desde isotipo-hueso-sobre-tinta.png.
  - public/marca/isotipo-hueso.png (96x96) e isotipo-tinta.png (96x96)
    para usar en la interfaz.
- Imprime la lista de archivos con sus medidas.

## Cambios en la app
- Borrá src/app/favicon.ico (lo reemplaza icon.png por convención de
  Next).
- src/app/manifest.ts: description "Mensualidades cobradas para
  gimnasios", background_color "#131110", theme_color "#131110".
- src/app/layout.tsx: themeColor "#131110" en viewport. Nada más.
- src/components/app/encabezado-app.tsx: a la izquierda del nombre del
  gimnasio, el isotipo hueso de 28x28 con next/image (alt="Minerva").
  Conservá el rótulo "Minerva" visible desde sm. No cambies colores ni
  tamaños de texto.
- src/app/login/page.tsx: reemplazá el rótulo "Minerva" de arriba del
  panel en tinta por el isotipo hueso de 40x40 seguido del rótulo
  "Minerva" (en fila, centrados verticalmente, gap de 12 px). El
  resto del login no se toca.
- src/app/manifest.test.ts: solo si hace falta, agregá un caso que
  verifique los colores nuevos. No borres los casos existentes.

## Archivos que podés crear o tocar
scripts/marca/generar-imagenes.mjs, package.json (solo lo indicado),
package-lock.json (solo por agregar sharp), public/icons/*,
public/marca/*, src/app/icon.png, src/app/apple-icon.png,
src/app/favicon.ico (borrar), src/app/manifest.ts,
src/app/manifest.test.ts, src/app/layout.tsx (solo themeColor),
src/components/app/encabezado-app.tsx, src/app/login/page.tsx.

## PROHIBIDO
- Tocar assets/marca/, src/lib/, src/proxy.ts, globals.css, otros
  componentes, migraciones o pruebas de integración.
- Colores sueltos de Tailwind. NO `any` ni `// @ts-ignore`.
- Push o merge.

## Criterios de aceptación (corré cada uno y pegá la salida)
1. `npm.cmd run marca:imagenes` -> lista de archivos y medidas.
2. `npm.cmd run typecheck` -> sin errores.
3. `npm.cmd run lint` -> sin errores.
4. `npm.cmd run test` -> pasan todos.
5. `npm.cmd run build` -> éxito.
6. `git status --short` -> solo archivos permitidos.

## Git
Si tu sandbox no te deja escribir en .git, dejá todo sin commitear y
anotalo. El director técnico commitea.

## Entrega (pegame esto de vuelta)
- Salida literal de los criterios 1 a 6.
- Qué NO pudiste hacer o qué decidiste distinto y por qué.
````

## Comando para lanzarla (PowerShell)
```powershell
Get-Content -Raw -Encoding utf8 "C:\Users\juice\Minerva-tareas\prompts\T12.txt" | codex exec -C "C:\Users\juice\Minerva-tareas\12-logo-e-iconos" -s workspace-write -c sandbox_workspace_write.network_access=true --add-dir "C:\Users\juice\AppData\Local\npm-cache" -
```
