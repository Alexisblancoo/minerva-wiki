---
titulo: "Guion de visita en frío (Fase 0)"
tipo: validacion
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[supuestos]]"
  - "[[plantilla-entrevista]]"
  - "[[tablero-seguir-parar]]"
  - "[[ADR-001-whatsapp-numero-central-y-tope]]"
  - "[[ADR-002-alcance-mvp-planes-roles-y-pagos]]"
  - "[[ADR-011-construccion-mvp-antes-visitas]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: media
---

**Por qué existe:** Estandariza las 10 visitas en frío de Fase 0 para validar hechos reales de la calle sin sesgar al entrevistado ni vender humo.
**Para qué sirve:** Descubrir si el dolor de cobros existe, validar los supuestos críticos (`S-01` a `S-09`) y cerrar al menos 3 pilotos pagados o preventas reales.
**Cómo se usa:** Llevar en el celular antes de entrar al negocio; escuchar más que hablar, anotar hechos concretos tras salir en `raw/entrevistas/` usando [[plantilla-entrevista]] y pedir `INGERIR`.

## Notas prácticas antes de entrar
- **Horario:** Ir en **horas bajas** (ej. media mañana o media tarde), nunca en hora pico de ingreso.
- **Si no está el dueño:** Preguntar cuándo viene y aprovechar para hacerle a recepción únicamente las preguntas de **control actual** y **quién opera la puerta**.
- **No pitchear ni mostrar el sistema antes de tiempo:** Primero entender cómo trabajan hoy; recién en la sección 3 mostrar el sistema real si hay dolor real.
- **Hechos pasados > promesas futuras:** Preguntar por el mes pasado y montos reales en lugar de hipótesis.
- **La calle manda:** Si cuentan otro dolor más urgente (ej. captar alumnos o rutinas), anotarlo tal cual sin defender el plan original.

## Estructura de la conversación (10 a 15 minutos)

### 1. Apertura (30 segundos)
> "Buenas, soy desarrollador y estoy armando un sistema para gimnasios. Antes de programarlo quiero entender cómo trabajan de verdad. ¿Me regala 10 minutos?"

### 2. Diagnóstico del día a día (validar `S-01` a `S-04`, `S-06`, `S-07`, `S-08`)
1. **Dolor principal (`S-03`, `S-06`) — primera pregunta, antes de mencionar cobros:** *"Si pudiera resolver un solo problema administrativo de su negocio mañana mismo, ¿cuál sería?"* (observar si mencionan cobros, captación, rutinas, facturación SIAT o hardware).
2. **Control actual (`S-01`):** *"¿Cómo llevan hoy el control de quién pagó y cuándo le vence?"* (cuaderno, Excel, sistema, memoria).
3. **Sistemas previos y gasto actual (`S-01`, `S-09`):** *"¿Probó algún sistema o app para esto? ¿Qué pasó? ¿Paga hoy por alguno, y cuánto?"*
4. **Quién opera y controla la puerta (`S-04`, [[ADR-002-alcance-mvp-planes-roles-y-pagos]]):** *"¿Quién controla la puerta o recepción cuando entra la gente? ¿Solo usted, o tiene recepcionista/profesores que también cobran?"*
5. **Socios activos, vencidos y plata perdida (`S-02`):** *"¿Cuántos socios activos tiene? El mes pasado, ¿cuántos quedaron con la mensualidad vencida y cómo se enteró? ¿Cuánta plata calcula que fue?"*
6. **Planes por fecha vs. paquetes por clases (`S-07`, [[ADR-002-alcance-mvp-planes-roles-y-pagos]]):** *"¿Qué planes vende? ¿Solo mensual/trimestral por fecha, o también vende paquetes por cantidad de clases (ej. 8 o 12 clases)?"*
7. **Adelantos y pagos parciales (`S-07`, [[ADR-002-alcance-mvp-planes-roles-y-pagos]]):** *"Cuando un socio no tiene completo, ¿acepta adelantos / pagos parciales o solo mes completo?"*
8. **Recordatorios por WhatsApp (`S-08`, [[ADR-001-whatsapp-numero-central-y-tope]]):** *"¿Les avisa por WhatsApp antes de que venzan, o recién cuando vienen y ya están vencidos?"*
9. **Ventas en el gimnasio ([[tienda-del-gimnasio]]):** *"¿Venden productos en el gimnasio (proteína, agua, bebidas)? ¿Cómo llevan esas ventas y el stock hoy? ¿Le serviría verlo en el mismo sistema?"*

### 3. Sistema real y cierre de piloto (`S-05`, `S-08`, `S-09`, [[ADR-011-construccion-mvp-antes-visitas]])
*(Recién aquí, **después** de terminar todas las preguntas de diagnóstico y **nunca antes**, mostrar el sistema real del Hito 3 en el celular si el entrevistado expresó dolor con mensualidades/vencimientos)*

> "Mire, este es el sistema funcionando en el celular: acá ve quién debe y quién vence esta semana, acá busca al socio en la puerta y le sale al instante si está al día o vencido, y con esto mismo se programa el aviso automático de WhatsApp desde el número de avisos nombrando a su negocio."

1. **Objeción número central (`S-08`):** *"¿Le molestaría que el recordatorio salga de un número de avisos de Minerva nombrando a su gimnasio y derivando consultas a su WhatsApp?"*
2. **Anclaje de precio (`S-09`):** Decir textualmente: *"El piloto cuesta 250 bolivianos al mes"* ([[ADR-013-precio-del-piloto]]; 350 si pasa de 200 socios activos) y **anotar la reacción textual** (sin bajar el precio de inmediato ni preguntar cuánto pagaría).
3. **Cierre con compromiso real (`S-05`, [[tablero-seguir-parar]]):**
   - Pedir una **seña por QR de 250 Bs (el primer mes)**, **reembolsable si en 30 días no está funcionando**.
   - Si no acepta pagar la seña en el momento, pedir **confirmación escrita por WhatsApp** con el **monto** y la **fecha de inicio** acordada.
   - *(Recordatorio: un "sí" verbal sin seña ni confirmación escrita por WhatsApp no cuenta como piloto cerrado en [[tablero-seguir-parar]]).*
