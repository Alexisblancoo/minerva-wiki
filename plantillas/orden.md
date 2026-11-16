---
titulo: "Orden TNN: Nombre"
tipo: orden
tarea: TNN
hito: 1
agente: OpenCode # OpenCode | Antigravity | Codex | Hermes
rama: tarea/NN-nombre
zona_critica: false
estado: borrador # borrador | lista | en-curso | entregada | aprobada | devuelta
depende_de: []
fuentes: []
relacionadas:
  - "[[hito-1-tareas]]"
  - "[[agentes]]"
creado: {{date}}
actualizado: {{date}}
confianza: alta
---

**Por qué existe:** Guarda la orden exacta entregada al ejecutor de la TNN.
**Para qué sirve:** Trazabilidad: revisar la entrega contra lo que se pidió.
**Cómo se usa:** Copiar el bloque al agente asignado. Al cerrar, `/cerrar-tarea TNN`.

````
# ORDEN TNN — Título

AGENTE:
RAMA: tarea/NN-nombre (creada desde main actualizado)
DIRECTORIO DE TRABAJO: raíz del repo minerva-app.

## Objetivo

## Contexto (decisiones ya tomadas, no las cambies)

## Archivos que podés crear o tocar

## Archivos y acciones PROHIBIDOS

## Pasos

## Criterios de aceptación (corré cada uno y pegá la salida)

## Entrega (pegame esto de vuelta)
- Rama usada y `git log --oneline main..HEAD`.
- Salida literal de los criterios.
- `git diff main --stat`.
- Qué NO pudiste hacer o qué decidiste distinto a la orden y por qué.
````
