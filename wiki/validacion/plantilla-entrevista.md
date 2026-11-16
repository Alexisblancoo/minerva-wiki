---
titulo: "Plantilla de notas de entrevista (para raw/entrevistas/)"
tipo: validacion
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[guion-visita]]"
  - "[[supuestos]]"
  - "[[tablero-seguir-parar]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: alta
---

**Por qué existe:** Estandariza las notas crudas de cada visita para que ninguna entrevista olvide los datos críticos de validación.
**Para qué sirve:** Copiarla en `raw/entrevistas/AAAA-MM-DD-nombre-negocio.md` tras cada visita y luego ejecutar `INGERIR`.
**Cómo se usa:** Completar con hechos literales, citas textuales y números observados (sin maquillar ni interpretar de más; el análisis va en `wiki/`).

> **Desde 2026-11-15:** la versión que se usa es `plantillas/entrevista-raw.md` (se inserta en Obsidian con el comando "Insertar plantilla"). Agrega vertical, audio y la pregunta de renovación de `S-12`. O más simple: pasarle al agente la transcripción o las notas sueltas y pedir `ENTREVISTA`. El bloque de abajo queda como referencia.

## Plantilla para copiar en `raw/entrevistas/AAAA-MM-DD-nombre-negocio.md`

```markdown
# Entrevista: [Nombre del negocio]
- **Fecha:** AAAA-MM-DD
- **Rubro:** [Gimnasio | Box Crossfit | Pilates | Academia baile/artes marciales | Otro]
- **Zona (Santa Cruz):** [Zona / Barrio]
- **Entrevistado y cargo:** [Nombre - Dueño / Encargado / Recepcionista]
- **Cantidad aproximada de socios activos:** [Número o rango dicho por el negocio]

## 1. Operación actual
- **Cómo controlan mensualidades hoy:** [Cuaderno / Excel / Memoria / Otro sistema: cuál]
- **Quién controla la puerta y quién cobra:** [Solo dueño / Recepción / Profesores]
- **¿Les preocupa que recepción vea ingresos totales?:** [Sí / No / No aplica]
- **Qué pasa cuando alguien está vencido:** [Se le avisa en puerta / Sigue entrando / etc.]

## 2. Planes y pagos
- **Tipos de planes que venden:** [Mensual / Trimestral / Semestral / Por clases / Otro]
- **¿Venden paquetes por clases?:** [Sí (detallar cómo controlan) / No]
- **¿Aceptan adelantos o pagos parciales?:** [Sí (detallar frecuencia) / No]
- **¿Piden facturación SIAT o algo fuera del MVP?:** [Sí: qué / No]

## 3. WhatsApp y dolor principal
- **Cómo avisan vencimientos hoy:** [Manual por WhatsApp / No avisan / En persona]
- **Reacción al número central de Minerva:** [Acepta / Prefiere número propio / Le da igual]
- **Dolor principal declarado por el entrevistado:** [Cita textual o resumen fiel]

## 4. Precio y compromiso (Piloto / Preventa)
- **Disposición a pagar declarada (Bs/mes):** [Monto o rango mencionado, o "No quiso dar número"]
- **¿Acepta piloto pagado / preventa por QR?:** [Sí / Tal vez (qué condición puso) / No]
- **Resultado final de la visita:** [Compromiso de piloto | Interesado sin compromiso | Descartado]

## 5. Notas crudas / Citas textuales
- [Cualquier observación, foto en `raw/assets/` o frase literal relevante]
```

