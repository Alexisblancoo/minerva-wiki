---
titulo: "Arquitectura: WhatsApp Cloud API (número central y tope)"
tipo: arquitectura
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[vision-general]]"
  - "[[modelo-datos]]"
  - "[[rutas-servidor]]"
  - "[[tareas-programadas]]"
  - "[[ADR-001-whatsapp-numero-central-y-tope]]"
  - "[[ADR-005-whatsapp-cloud-api-oficial]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: media
---

**Por qué existe:** Detalla cómo Minerva se integra con la WhatsApp Cloud API oficial de Meta para enviar recordatorios sin bloquear el lanzamiento.
**Para qué sirve:** Definir el flujo de envío desde número central, la estructura de plantillas, el control del tope mensual y el manejo de webhooks.
**Cómo se usa:** Referencia técnica para configurar Meta Business y programar el módulo de mensajería en Fase 1.

## Arquitectura de envío (MVP — Fase 1)

En el MVP se usa **exclusivamente la WhatsApp Cloud API oficial de Meta** desde **un número central de Minerva** ([[ADR-001-whatsapp-numero-central-y-tope]], [[ADR-005-whatsapp-cloud-api-oficial]]).

```mermaid
sequenceDiagram
    participant Cron as /api/cron/vencimientos
    participant DB as PostgreSQL (Supabase)
    participant Meta as Meta Cloud API (Número central)
    participant Socio as Socio (WhatsApp)
    participant WH as /api/webhooks/whatsapp

    Cron->>DB: Busca socios por vencer (sin aviso previo hoy) y verifica tope mensual
    Cron->>Meta: POST /messages (plantilla utilidad con nombre gimnasio y teléfono consultas)
    Meta-->>Cron: 200 OK (meta_message_id)
    Cron->>DB: Guarda registro en notificaciones_whatsapp (estado: enviado)
    Meta-->>Socio: Entrega mensaje
    Meta->>WH: POST webhook estado (delivered / read / failed)
    WH->>WH: Valida X-Hub-Signature-256
    WH->>DB: Actualiza estado en notificaciones_whatsapp
```

## Reglas de negocio y plantillas
1. **Plantilla de utilidad preaprobada:** Los avisos se envían fuera de la ventana de 24 h, por lo que requieren plantilla aprobada en categoría *Utility* en Meta.
2. **Contenido obligatorio ([[ADR-001-whatsapp-numero-central-y-tope]]):**
   - Nombra al socio.
   - Nombra explícitamente al **gimnasio (`tenants.nombre`)**.
   - Indica la fecha de vencimiento (en formato local `America/La_Paz`).
   - Indica el **número del gimnasio (`tenants.telefono_contacto`)** al cual escribir para consultas o enviar comprobante.
3. **Tope mensual por socio:** Antes de enviar, el sistema cuenta los registros de `notificaciones_whatsapp` del socio en el mes calendario (`America/La_Paz`) y bloquea envíos que superen el tope (`[PENDIENTE: investigar]` valor del tope y tarifa real de Meta para Bolivia).
4. **Respuesta entrante al número central:** Si un socio igual responde al número de Minerva, se puede configurar un mensaje automático breve recordando el número de contacto del gimnasio (o ignorar si no se abre ventana de soporte, `[PENDIENTE: definir]` en Fase 1).

## Dependencias de supuestos abiertos (`S-xx`)
- **`S-08` (Número central y viabilidad económica):**
  - Si las entrevistas muestran que los dueños **rechazan** que el aviso salga de un número central de Minerva, habría que adelantar el onboarding multi-WABA (número propio por gimnasio) previsto para Fase 2.
  - Si la tarifa real de Meta para Bolivia hace inviable absorber el costo con el precio que el mercado acepta pagar (`S-09`), habrá que ajustar el tope de avisos por socio o cobrar paquetes de mensajes aparte.
- **`S-07` (Solo planes por fecha):** La plantilla actual avisa por **fecha de vencimiento**. Si se reabren paquetes por clases (>= 3 de 10 visitas), se necesitaría una segunda plantilla para aviso de *"te quedan N clases"*.

