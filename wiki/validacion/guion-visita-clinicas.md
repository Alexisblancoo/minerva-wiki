---
titulo: "Guion de conversación en clínicas (exploración del vertical)"
tipo: validacion
fuentes:
  - raw/verticales/2026-11-15-plantilla-clinicas-gemini.md
relacionadas:
  - "[[vertical-clinicas]]"
  - "[[guion-visita]]"
  - "[[supuestos]]"
  - "[[tablero-seguir-parar]]"
creado: 2026-11-15
actualizado: 2026-11-15
confianza: baja
---

**Por qué existe:** Permite explorar el vertical de clínicas en 10 minutos sin vender ni prometer nada.
**Para qué sirve:** Juntar hechos para los supuestos `S-13` a `S-15` de [[supuestos]].
**Cómo se usa:** Entrar en horas bajas, pedir permiso si se graba, anotar al salir con `plantillas/entrevista-raw.md` (`Vertical: Clínica`) y pedir `ENTREVISTA`. **No se ofrece piloto ni precio:** todavía no hay producto de clínicas.

## Diferencias con el guion original de la plantilla
- Las preguntas piden hechos de la semana pasada, no opiniones ni futuros.
- No se describe la solución ni se pregunta "¿cuánto pagaría?".
- Presentación honesta: desarrollador que investiga antes de construir.

## Apertura (30 segundos)
> "Buenas, soy desarrollador y estoy investigando cómo manejan los turnos las clínicas antes de construir nada. ¿Me regala 10 minutos?"

## Preguntas
1. **Dolor principal, sin sugerir (`S-13`):** *"Si pudiera resolver un solo problema administrativo de la clínica mañana, ¿cuál sería?"*
2. **Cómo agendan hoy:** *"¿Dónde anotan los turnos? ¿Quién los da?"* (cuaderno, Google Calendar, sistema, WhatsApp)
3. **Ausencias con números (`S-13`):** *"La semana pasada, ¿cuántos turnos tenían agendados y cuántos pacientes no vinieron sin avisar?"*
4. **Costo real (`S-13`):** *"La última vez que pasó, ¿pudieron meter a otro paciente en esa hora o quedó vacía? ¿Cuánto vale más o menos esa hora?"*
5. **Parche actual (`S-14`):** *"¿Les recuerdan el turno? ¿Quién lo hace, cuándo y cuánto tiempo le lleva?"*
6. **Gasto actual (`S-14`):** *"¿Probaron algún sistema o app para esto? ¿Qué pasó? ¿Pagan hoy por alguno, y cuánto?"*
7. **Datos que guardan (`S-15`):** *"Además de nombre, teléfono y hora, ¿necesitan anotar algo del paciente para dar el turno?"*

## Cierre
> "Gracias. Si llego a construir algo para esto, ¿le puedo escribir para mostrárselo?"

Anotar el WhatsApp de contacto solo si lo ofrecen. Eso cuenta como `estado: interesado`, nunca como piloto.
