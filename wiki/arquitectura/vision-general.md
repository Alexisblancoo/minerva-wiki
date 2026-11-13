---
titulo: "Arquitectura: Visión general"
tipo: arquitectura
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[modelo-datos]]"
  - "[[multi-tenant-rls]]"
  - "[[rutas-servidor]]"
  - "[[whatsapp]]"
  - "[[tareas-programadas]]"
  - "[[seguridad]]"
  - "[[ADR-003-monolito-nextjs-typescript]]"
  - "[[ADR-004-datos-supabase-rls-y-zod]]"
  - "[[ADR-009-hosting-y-regla-comercial]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: media
---

**Por qué existe:** Muestra el mapa completo de piezas técnicas de Minerva y cómo se comunican entre sí.
**Para qué sirve:** Mantener la regla de "menos piezas, menos código" y ubicar rápidamente dónde vive cada responsabilidad antes de programar en Fase 1.
**Cómo se usa:** Punto de entrada técnico para entender cómo encajan [[modelo-datos]], [[multi-tenant-rls]], [[rutas-servidor]], [[whatsapp]], [[tareas-programadas]] y [[seguridad]].

## Topología del monolito

Minerva se diseña como un **monolito TypeScript estricto** en Next.js (App Router) conectado a Supabase y a la WhatsApp Cloud API oficial de Meta ([[ADR-003-monolito-nextjs-typescript]], [[ADR-004-datos-supabase-rls-y-zod]], [[ADR-005-whatsapp-cloud-api-oficial]]).

```mermaid
flowchart TB
    subgraph Clientes["Dispositivos en el gimnasio"]
        D["Dueño / Recepción (PWA Mobile-First)"]
    end

    subgraph App["Monolito Next.js (App Router + Zod)"]
        UI["Vistas UI (Tailwind + shadcn/ui)"]
        API["Rutas de servidor /api/*"]
        CRON_EP["/api/cron/vencimientos"]
        WH_EP["/api/webhooks/whatsapp"]
    end

    subgraph Datos["Supabase"]
        AUTH["Supabase Auth"]
        PG["PostgreSQL + RLS (tenant_id)"]
    end

    subgraph Externos["Servicios externos"]
        CRON_TRG["Disparador Cron diario (ADR-006)"]
        META["Meta WhatsApp Cloud API (Número central)"]
    end

    D -->|"HTTPS"| UI
    UI -->|"Server Actions / API"| API
    D -->|"Login"| AUTH
    API -->|"Cliente tipado + JWT"| PG
    CRON_TRG -->|"1x/día + CRON_SECRET"| CRON_EP
    CRON_EP -->|"service_role"| PG
    CRON_EP -->|"Plantillas utilidad"| META
    META -->|"Webhook estados/entrantes"| WH_EP
    WH_EP -->|"service_role"| PG
```

## Principios arquitectónicos
1. **Un solo lenguaje y repo:** TypeScript estricto (`cero any`) de punta a punta ([[ADR-003-monolito-nextjs-typescript]]).
2. **Aislamiento en la base de datos:** Toda consulta de usuario pasa por RLS usando `tenant_id` ([[multi-tenant-rls]]).
3. **Separación de roles:** `dueno` y `recepcion` comparten operación diaria, pero recepción no accede a métricas de ingresos ([[ADR-002-alcance-mvp-planes-roles-y-pagos]]).
4. **Huso horario explícito:** Persistencia en UTC, lógica de negocio en `America/La_Paz` ([[ADR-007-zona-horaria-utc-la-paz]]).
5. **Hosting comercial pendiente:** Desarrollo en Vercel gratis; antes del primer piloto pagado se decide hosting comercial en un ADR dedicado ([[ADR-009-hosting-y-regla-comercial]]).

## Dependencias de supuestos abiertos (`S-xx`)
- **`S-03`, `S-05`, `S-06` (Dolor principal, pilotos y alcance sin SIAT/hardware):** Si la calle exige facturación SIAT o control físico con molinetes, cambia la topología de integraciones externas.
- **`S-04` (Roles `dueno` y `recepcion`):** Si las visitas muestran un tercer rol (ej. profesor que solo marca asistencia sin cobrar), habrá que ampliar la matriz de permisos en [[multi-tenant-rls]] y [[seguridad]].
- **`S-07` (Solo planes por fecha y sin adelantos):** Si >= 3 de 10 negocios piden paquetes por clases o pagos parciales, hay que agregar tabla de asistencias/descuento de clases o cuenta corriente en [[modelo-datos]].
- **`S-08` (Número central de WhatsApp):** Si los dueños rechazan el número central de Minerva, habría que adelantar el onboarding multi-WABA de Fase 2 en [[whatsapp]].

