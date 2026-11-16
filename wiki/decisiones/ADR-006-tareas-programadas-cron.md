---
titulo: "ADR-006: Tareas programadas diarias vía endpoint Next.js protegido"
tipo: decision
estado: aceptada
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[tareas-programadas]]"
  - "[[whatsapp]]"
  - "[[ADR-007-zona-horaria-utc-la-paz]]"
  - "[[ADR-009-hosting-y-regla-comercial]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: media
---

**Por qué existe:** Resuelve la disyuntiva dejada en `raw/fundacion/2026-11-13-plan-fundacional.md` entre `pg_cron` de Supabase y el cron del hosting.
**Para qué sirve:** Definir dónde vive la lógica diaria de detección de vencimientos y disparo de avisos por WhatsApp.
**Cómo se usa:** Referencia directa para [[tareas-programadas]] y [[rutas-servidor]].

## Contexto
El sistema debe ejecutar un proceso diario que detecte socios próximos a vencer (en horario de `America/La_Paz`) y dispare plantillas por WhatsApp Cloud API sin enviar duplicados.

## Opciones consideradas
1. **Lógica en `pg_cron` + Edge Functions de Supabase:** Divide el backend entre Next.js y Deno/SQL, rompiendo el principio de monolito simple.
2. **Endpoint en Next.js disparado por un cron diario (elegida):** Toda la lógica (consulta, idempotencia, llamada a Meta y logging) vive en TypeScript dentro del mismo monolito. El disparador puede ser el cron del hosting elegido en [[ADR-009-hosting-y-regla-comercial]] o `pg_cron`+`pg_net` llamando a la misma ruta HTTPS.

## Decisión
- La lógica de detección de vencimientos y envío de avisos vive en una **ruta interna de Next.js** (`/api/cron/vencimientos`), protegida con secreto compartido (`CRON_SECRET`) y ejecutada una vez al día.
- El disparador externo será el cron nativo del hosting comercial que se elija en [[ADR-009-hosting-y-regla-comercial]] (o `pg_cron` + `pg_net` como respaldo si el hosting no incluye cron).

## Consecuencias
- **Positivas:** Mantiene un solo lenguaje (TypeScript), reutiliza la integración de WhatsApp y facilita pruebas locales.
- **Negativas / Riesgos:** Requiere control estricto de idempotencia (tabla de registro de avisos enviados) para evitar mensajes duplicados si el cron reintenta.

