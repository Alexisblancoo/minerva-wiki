---
titulo: "Plan de construcción del MVP (minerva-app)"
tipo: producto
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[roadmap]]"
  - "[[supuestos]]"
  - "[[vision-general]]"
  - "[[modelo-datos]]"
  - "[[multi-tenant-rls]]"
  - "[[rutas-servidor]]"
  - "[[whatsapp]]"
  - "[[tareas-programadas]]"
  - "[[ADR-011-construccion-mvp-antes-visitas]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: media
---

**Por qué existe:** Traduce la arquitectura del MVP en 4 hitos secuenciales y verificables para construir `minerva-app` con foco estricto en velocidad.
**Para qué sirve:** Guiar qué se programa en qué orden, cómo se prueba cada hito y qué partes quedan expuestas si la calle refuta algún supuesto `S-xx`.
**Cómo se usa:** Ejecutar hito por hito en el repo `minerva-app`; **salir a las 10 visitas al terminar el Hito 3** y respetar el límite de **3 semanas** para llegar a ese punto ([[ADR-011-construccion-mvp-antes-visitas]]).

## Regla de tiempo y salida a la calle
- **Límite duro:** Si el **Hito 3 no está listo en 3 semanas**, se detiene la programación y se revisa el alcance.
- **Puerta de calle:** Con el Hito 3 funcionando, se ejecutan las 10 visitas de [[guion-visita]]. El Hito 4 se completa para operar los pilotos cerrados en Fase 1.

```mermaid
flowchart LR
    H1["Hito 1: Base<br/>Next.js + Supabase + Auth + RLS"] --> H2["Hito 2: Núcleo<br/>Socios + Planes + Pagos (La_Paz)"]
    H2 --> H3["Hito 3: Uso diario<br/>Control puerta + Panel dueño"]
    H3 -->|"Límite <= 3 semanas<br/>Salir a 10 visitas"| CALLE["Visitas Fase 0<br/>Meta: >= 3 pilotos cerrados"]
    CALLE -->|"Cumple >= 3"| H4["Hito 4: Avisos<br/>WhatsApp Cloud API + Cron diario"]
```

---

## Hito 1 — Base (Multi-tenant, Auth y RLS)
- **Qué se entrega:**
  - Proyecto Next.js (App Router, TypeScript estricto, Tailwind + shadcn/ui, configuración PWA) en `minerva-app`.
  - Migraciones SQL iniciales en Supabase para `tenants` y `tenant_users` + generación de tipos TypeScript.
  - Flujo de login con Supabase Auth y protección de rutas en servidor.
  - Políticas RLS activas separando datos por `tenant_id` y distinguiendo los roles `dueno` y `recepcion` ([[multi-tenant-rls]]).
- **Cómo se comprueba que funciona:**
  - Crear 2 negocios de prueba (`Tenant A` y `Tenant B`), cada uno con un usuario `dueno` y un usuario `recepcion`.
  - Verificar con pruebas manuales/consultas que un usuario de `Tenant A` **nunca** puede leer ni modificar filas de `Tenant B`.
  - Verificar que `recepcion` no puede acceder a rutas o vistas marcadas como exclusivas de `dueno`.
- **Supuestos `S-xx` de los que depende:**
  - **`S-04` (Dos roles `dueno` y `recepcion`):** Si las visitas revelan otro rol (ej. profesor) o múltiples sucursales por dueño, hay que extender `tenant_users` y las políticas RLS.

---

## Hito 2 — Núcleo (Socios, Planes por fecha y Pagos)
- **Qué se entrega:**
  - Migraciones SQL de `planes`, `socios` y `pagos` ([[modelo-datos]]).
  - CRUD de socios (alta, edición, baja lógica y búsqueda).
  - CRUD de planes por fecha (`dueno` únicamente).
  - Registro de pagos (`POST /api/pagos` validado con Zod) con `monto_bs` guardado y cálculo de `fecha_inicio` y `fecha_vencimiento` en `America/La_Paz`, actualizando `socios.fecha_vencimiento_actual` ([[ADR-007-zona-horaria-utc-la-paz]]).
- **Cómo se comprueba que funciona:**
  - Registrar un socio y un pago mensual a las **22:00 hora Bolivia** (02:00 UTC del día siguiente) y verificar que `fecha_inicio` y `fecha_vencimiento` correspondan al día calendario correcto de `America/La_Paz`.
  - Comprobar que `recepcion` puede crear socios y registrar pagos, pero recibe `403` si intenta crear o editar planes.
- **Supuestos `S-xx` de los que depende:**
  - **`S-07` (Solo planes por fecha y sin pagos parciales):** Si >= 3 de 10 negocios piden paquetes por clases, o la calle exige adelantos/cuotas, habrá que modificar `planes`, `pagos` y agregar `asistencias` o saldos.
  - **`S-06` (Sin SIAT ni datos clínicos):** Si algún segmento exige facturación SIAT en el MVP, cambia la tabla `pagos` y sus validaciones.

---

## Hito 3 — Uso diario (Puerta + Panel del dueño) -> *Salida a la calle*
- **Qué se entrega:**
  - Pantalla mobile-first de **Control de ingreso**: búsqueda instantánea de socio por nombre o CI mostrando estado claro **Al día / Vencido** y días restantes/atraso.
  - **Panel del dueño** (`/api/panel/resumen`, solo `dueno`): listado de quién debe (vencidos), quién vence esta semana e ingresos del mes calculados en `America/La_Paz`.
  - Bloqueo explícito para que `recepcion` no vea el panel de ingresos del mes.
- **Cómo se comprueba que funciona:**
  - En celular (PWA), buscar un socio y ver su estado en menos de 10 segundos.
  - Entrar como `dueno` y ver totales del mes, vencidos y próximos a vencer; entrar como `recepcion` y confirmar que el panel de ingresos está oculto en UI y devuelve `403` en API.
- **Supuestos `S-xx` de los que depende:**
  - **`S-01`, `S-02`, `S-03` (Control manual, fuga de vencidos y dolor principal):** Si en las 10 visitas el dolor principal resulta ser otro (ej. captar alumnos o rutinas), el producto completo mostrado en Hito 3 pierde tracción comercial.
  - **`S-05`, `S-09` (Pilotos cerrados y precio en Bs):** Determinan si el sistema mostrado cierra >= 3 pilotos con seña QR o confirmación escrita.

---

## Hito 4 — Avisos (WhatsApp Cloud API + Barrido diario)
- **Qué se entrega:**
  - Migración SQL de `notificaciones_whatsapp` con restricción de idempotencia ([[modelo-datos]]).
  - Integración con **WhatsApp Cloud API oficial de Meta** usando el número central de Minerva y plantilla de utilidad aprobada ([[whatsapp]]).
  - Endpoint `POST /api/cron/vencimientos` protegido por `CRON_SECRET`, con control de tope mensual por socio y zona horaria `America/La_Paz` ([[tareas-programadas]]).
  - Webhook `GET/POST /api/webhooks/whatsapp` con validación `X-Hub-Signature-256`.
- **Cómo se comprueba que funciona:**
  - Ejecutar el cron manualmente contra socios de prueba por vencer: verificar recepción del WhatsApp nombrando al gimnasio y su número de consultas, actualización de estado vía webhook (`sent`/`delivered`) y que una segunda ejecución el mismo día **no** duplica el envío.
- **Supuestos `S-xx` de los que depende:**
  - **`S-08` (Número central y tope mensual):** Si los dueños rechazan el número central o la tarifa real de Meta para Bolivia invalida el margen, hay que ajustar el tope, el precio (`S-09`) o el flujo de WABA.
  - **Dependencia previa de [[ADR-009-hosting-y-regla-comercial]]:** Antes de operar el Hito 4 con el primer piloto pagado, debe estar cerrado el ADR de hosting comercial y su disparador de cron.

