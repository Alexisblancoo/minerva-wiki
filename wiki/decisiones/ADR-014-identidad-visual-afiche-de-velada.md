---
titulo: "ADR-014: Identidad visual «afiche de velada»"
tipo: decision
estado: aceptada
fuentes: []
relacionadas:
  - "[[vision]]"
  - "[[vertical-clinicas]]"
  - "[[T10-estructura-ui]]"
  - "[[plan-construccion]]"
creado: 2026-11-18
actualizado: 2026-11-18
confianza: media
---

**Por qué existe:** La app usaba el negro por defecto de shadcn y no tenía identidad; las pantallas del Hito 2 son las que se van a mostrar en las visitas.
**Para qué sirve:** Fija el mundo visual de Minerva y la regla para los agentes: toda pantalla nueva respeta `DESIGN.md` en `minerva-app`.
**Cómo se usa:** Antes de escribir una orden con pantallas, citar `DESIGN.md` y `PRODUCT.md`. Para un rubro nuevo (clínicas, enfermerías) se cambia solo el acento `--marca`.

## Contexto
- El fundador juntó 52 referencias (31 únicas) en `Desktop\diseño`: afiches de MMA de un artista de TikTok, con marcas de UFC y atletas reales. Sirven como atmósfera, no como material.
- Usuario principal: la recepcionista en la puerta, con el celular, de pie y con prisa ([[vision]]). Marca madre para gimnasios hoy y clínicas y enfermerías después.
- Proceso con la skill `impeccable` (2026-11-18): `PRODUCT.md` con 4 preguntas al fundador, sorteo de dirección (degradado: sin conexión al catálogo) y página de decisión.

## Opciones consideradas
1. **Cartel chicha** (asignado por el sorteo): tinta fluorescente plana, letra de bloque pintada. Riesgo: en Santa Cruz se asocia al occidente del país y puede leerse como fiesta.
2. **Afiche de velada** (la favorita de impeccable): la lectura sobria de las referencias. Riesgo: es la lectura literal, y cuesta llevarla a clínicas.
3. **El estándar del rubro**: blanco, gris y azul.

## Decisión
**Afiche de velada**, elegida por el fundador. Fondo hueso, tinta casi negra, concreto para lo secundario y un solo bermellón para lo urgente. Una sola familia tipográfica, Archivo variable: ultracondensada en mayúsculas (`titular`) para títulos y datos que deciden, expandida (`rotulo`) para la marca, normal para el texto. Bordes de 1 px, radio de 4 px, sin sombras de tarjeta. El grano de impresión y el trazo de pincel bermellón van solo en superficies de marca (login, landing, redes) y en estados vacíos, nunca en pantallas de trabajo.

Implementado e integrado en `main` (`2058786`): tokens en `globals.css`, `DESIGN.md`, `PRODUCT.md`, regla en `AGENTS.md`, login, encabezado, navegación y estados vacíos. Verificado en el navegador a 390 y 1280 px, detector de impeccable sin hallazgos, 56 pruebas, 62 de integración y las 13 de rutas contra el servidor.

## Consecuencias
- **Positivas:** marca reconocible y distinta del software de gestión gris; jerarquía por ancho de letra con una sola fuente (liviana); los agentes tienen reglas escritas y verificables.
- **Negativas (lo que sacrificamos):** el riesgo de que cueste llevarla a clínicas se mitiga separando la base (marca madre) del acento por rubro (`--marca`), pero el titular condensado en mayúsculas puede sentirse duro para una clínica; se reevalúa al abrir ese rubro.

## Supuestos de los que depende
- `[SUPUESTO]` Los dueños de gimnasio perciben una interfaz con carácter como más profesional que una genérica. Se valida en las visitas.
- Logo del fundador en `Desktop/diseño/logos` (original) y `logos/limpios` (versiones limpias). Integrado con [[T12-logo-e-iconos]]: el isotipo (la cabeza) es el ícono de la app y acompaña al rótulo en el encabezado y el login; la palabra MINERVA en serif solo en landing y redes.
