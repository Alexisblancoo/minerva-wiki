---
titulo: "Guion de visita en frío (Fase 0)"
tipo: supuesto
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[supuestos]]"
  - "[[plantilla-entrevista]]"
  - "[[tablero-seguir-parar]]"
  - "[[ADR-001-whatsapp-numero-central-y-tope]]"
  - "[[ADR-002-alcance-mvp-planes-roles-y-pagos]]"
  - "[[ADR-010-demo-desechable-fase-0]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: media
---

**Por qué existe:** Estandariza las 10 visitas en frío de Fase 0 para validar hechos reales de la calle sin sesgar al entrevistado ni vender humo.
**Para qué sirve:** Descubrir si el dolor de cobros existe, validar los supuestos críticos (`S-01` a `S-09`) y cerrar al menos 3 pilotos pagados o preventas.
**Cómo se usa:** Llevar en el celular antes de entrar al negocio; escuchar más que hablar, anotar hechos concretos tras salir en `raw/entrevistas/` usando [[plantilla-entrevista]] y pedir `INGERIR`.

## Reglas de la visita
- **No pitchear de entrada:** Primero entender cómo trabajan hoy; recién al final presentar la propuesta si hay dolor real.
- **Hechos pasados > promesas futuras:** Preguntar *"¿qué pasó la última vez que...?"* en lugar de *"¿usarías un sistema que...?"*.
- **La calle manda:** Si cuentan otro dolor más urgente (ej. captar alumnos o rutinas), anotarlo tal cual sin defender el plan original.

## Estructura de la conversación (10 a 15 minutos)

### 1. Apertura (30 segundos)
> "Hola, estoy haciendo un relevamiento con dueños de gimnasios y academias acá en Santa Cruz sobre cómo manejan sus mensualidades y cobros. No vengo a venderle nada hoy, ¿me regala 5 minutos?"

### 2. Diagnóstico del día a día (validar `S-01`, `S-02`, `S-03`, `S-04`, `S-07`)
1. **Control actual (`S-01`):** *"¿Cómo llevan hoy el control de quién pagó y cuándo le vence?"* (cuaderno, Excel, sistema, memoria).
2. **Quién opera y controla la puerta (`S-04`, [[ADR-002-alcance-mvp-planes-roles-y-pagos]]):** *"¿Quién controla la puerta o recepción cuando entra la gente? ¿Solo vos, o tenés recepcionista/profesores que también cobran?"*
3. **Fugas y cobros olvidados (`S-02`):** *"¿Te ha pasado que alguien con mensualidad vencida siga entrando unos días sin que nadie se dé cuenta? ¿Cómo te enterás hoy de quién te debe?"*
4. **Planes por fecha vs. paquetes por clases (`S-07`, [[ADR-002-alcance-mvp-planes-roles-y-pagos]]):** *"¿Qué planes vendés? ¿Solo mensual/trimestral por fecha, o también vendés paquetes por cantidad de clases (ej. 8 o 12 clases)?"*
5. **Adelantos y pagos parciales (`S-07`, [[ADR-002-alcance-mvp-planes-roles-y-pagos]]):** *"Cuando un socio no tiene completo, ¿aceptás adelantos / pagos parciales o solo mes completo?"*
6. **Recordatorios por WhatsApp (`S-08`, [[ADR-001-whatsapp-numero-central-y-tope]]):** *"¿Les avisás por WhatsApp antes de que venzan, o recién cuando vienen y ya están vencidos?"*
7. **Dolor principal (`S-03`, `S-06`):** *"Si pudieras resolver un solo problema administrativo del negocio mañana mismo, ¿cuál sería?"* (observar si mencionan facturación SIAT, rutinas o hardware).

### 3. Demo desechable y cierre de piloto (`S-05`, `S-08`, `S-09`, [[ADR-010-demo-desechable-fase-0]])
*(Recién aquí, **después** de terminar todas las preguntas de diagnóstico y **nunca antes**, mostrar la demo desechable en el celular si el entrevistado expresó dolor con mensualidades/vencimientos)*

> "Mirá, esto es un ejemplo rápido en el celular de cómo se vería: acá ves quién debe, acá buscás al socio en la puerta y te sale al toque si está al día o vencido, y así sale el aviso automático de WhatsApp desde el número de avisos nombrando a tu negocio."

1. **Objeción número central (`S-08`):** *"¿Te molestaría que el recordatorio salga de un número de avisos de Minerva nombrando a tu gimnasio y derivando consultas a tu WhatsApp?"*
2. **Disposición a pagar (`S-09`):** *"Si esto te ahorra tiempo y te recupera mensualidades perdidas, ¿cuánto te parecería razonable pagar al mes en bolivianos?"*
3. **Cierre de piloto / preventa (`S-05`):** *"Estoy buscando 3 negocios en Santa Cruz para arrancar un piloto pagado por QR apenas esté listo. Si te lo dejo funcionando y te acompaño el primer mes, ¿te sumás?"* (pedir compromiso concreto: monto, fecha tentativa y contacto de WhatsApp).

