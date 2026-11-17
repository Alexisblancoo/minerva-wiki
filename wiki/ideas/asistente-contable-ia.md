---
titulo: "Idea en espera: asistente contable con IA"
tipo: idea
estado: en-espera
fuentes: []
relacionadas:
  - "[[vision]]"
  - "[[roadmap]]"
  - "[[precios-y-costos]]"
  - "[[ADR-013-precio-del-piloto]]"
  - "[[vertical-clinicas]]"
creado: 2026-11-17
actualizado: 2026-11-17
confianza: baja
---

**Por qué existe:** El fundador planteó el 2026-11-17 una IA "tipo Jarvis" que haga el trabajo de un contador, economista y analista financiero con 20 años de experiencia. La conversó con Gemini (hydrogen), que propuso cuatro prompts contables.
**Para qué sirve:** Guarda la idea sin construirla, con los prompts **reescritos para el negocio real de Minerva**: los originales describían otra empresa (clínicas con agenda multi-doctor, planes en dólares, backend .NET 10).
**Cómo se usa:** Mientras esté `en-espera` no se construye. Los prompts sirven para llevar la contabilidad de Minerva cuando empiece a facturar, **siempre con un contador matriculado que revise y firme**. Se reevalúa como producto cuando haya 3 pilotos cerrados de gimnasios ([[roadmap]]).

## Por qué está en espera
1. **Foco.** La regla de la wiki es una vertical a la vez. El Hito 3 vence el 2026-12-04 y todavía no hay visitas hechas. Primero gimnasios, después clínicas y enfermerías ([[vertical-clinicas]]), y recién después otro producto.
2. **No reemplaza legalmente a un contador.** `[SUPUESTO]` En Bolivia los estados financieros que acompañan la declaración del IUE los firma un contador matriculado. La IA puede ser su asistente, no su reemplazo. `[PENDIENTE: confirmar con un contador]`
3. **Datos tributarios sin verificar.** Las tasas y formularios de los prompts (IVA 13 %, IT 3 %, IUE 25 %, IUE-BE, ITF, Form. 200 y 400) vienen de Gemini y no se verificaron contra la Ley 843 ni las RND vigentes. Van marcados `[A VERIFICAR CON CONTADOR]`.

## Plan si se activa
```mermaid
flowchart LR
    A["Minerva factura<br/>(primeros pilotos)"] --> B["Usar los prompts para<br/>la contabilidad propia<br/>+ contador que revisa"]
    B --> C["3 pilotos de gimnasio<br/>cerrados"]
    C --> D["Entrevistas a contadores<br/>y dueños de pymes"]
    D -->|"hay dolor y pagan"| E["Evaluar como producto"]
    D -->|"no"| F["Descartar"]
```

## Datos de Minerva que usan los prompts
- **Qué vende:** SaaS de gestión por suscripción mensual, en bolivianos. Vertical activa: **gimnasios**. Próximas: **clínicas, consultorios y enfermerías** (precio `[PENDIENTE: definir]`).
- **Precio gimnasios:** 250 Bs/mes hasta 200 socios activos, 350 Bs/mes hasta 500 ([[ADR-013-precio-del-piloto]]).
- **Cobro:** QR o transferencia en Bs. Estado de cada cliente en la tabla `tenants` (`estado_suscripcion`: piloto, activo, suspendido; `vigencia_hasta`).
- **Costos en USD con tarjeta** ([[precios-y-costos]]): Supabase (~25 USD/mes), hosting (~20 USD/mes), dominio (~1 USD/mes), WhatsApp Cloud API (~0,0113 USD por mensaje de utilidad, sin confirmar), APIs de IA. Referencia de cambio: 11,71 Bs/USD (2026-11-15), pero cada cargo usa el tipo de cambio real del extracto.

## Prompts adaptados

### 1. Ingresos por suscripción y facturación
```text
Actuá como contador especializado en empresas SaaS en Bolivia (Régimen
General del SIN). Vas a llevar los ingresos de Minerva, un SaaS de
gestión por suscripción mensual en bolivianos. Hoy vende a gimnasios
(250 Bs/mes hasta 200 socios activos; 350 Bs/mes hasta 500) y más
adelante a clínicas, consultorios y enfermerías. Los clientes pagan por
QR o transferencia.

Entrada: export de la tabla `tenants` (id, nombre, vertical,
estado_suscripcion: piloto | activo | suspendido, vigencia_hasta), el
listado de facturas emitidas en el SIAT y el extracto bancario en Bs.

Armá en el libro Excel [MINERVA_INGRESOS_AAAA_MM.xlsx], en pestañas
nuevas con prefijo MIN_ (sin tocar las originales):
1. MIN_Suscripciones: una fila por cliente y mes con vertical, plan,
   monto, número de factura SIAT, fecha de cobro y estado.
2. MIN_Devengado: separá la fecha de cobro del mes de servicio. Si un
   cliente pagó varios meses por adelantado, el saldo no devengado va a
   "Ingresos cobrados por adelantado" y se reconoce mes a mes.
3. MIN_Impuestos: IVA débito fiscal e IT del mes sobre lo facturado
   [A VERIFICAR CON CONTADOR: tasas y base de cálculo].
4. MIN_Metricas: MRR por vertical (nuevo, bajas, neto), clientes
   activos, pilotos que pasan a pago y tasa de cobranza.
5. Alertas: COBRO_SIN_FACTURA (entró plata sin factura SIAT en el
   periodo), FACTURA_SIN_COBRO (más de 15 días) y CLIENTE_SUSPENDIDO_
   CON_COBRO.

Reglas: todo total, prorrateo e impuesto con fórmulas visibles, sin
números escritos a mano. Lo que no sepas, marcalo PENDIENTE; no
inventes tasas ni normas.
```

### 2. Conciliación bancaria (Bs) y gastos en dólares
```text
Actuá como auditor contable. Conciliá las cuentas de Minerva del mes
en [MINERVA_BANCOS_AAAA_MM.xlsx]: Extracto_BOB (cuenta en bolivianos),
Extracto_Tarjeta_USD (cargos internacionales) y Libro_Auxiliar.

1. Cobros de clientes (Bs): emparejá cada abono QR o transferencia con
   su factura en tres pasos: monto y referencia exactos; monto con
   tolerancia de redondeo y nombre o NIT del cliente en la glosa; y
   varios cobros de un mismo cliente que sumen un abono.
2. Gastos en USD: Supabase, hosting, dominio, Meta (WhatsApp Cloud API)
   y APIs de IA. Para cada cargo: monto en USD, monto debitado en Bs,
   tipo de cambio implícito, comisión bancaria e ITF
   [A VERIFICAR CON CONTADOR]. Clasificalo: COSTO_INFRAESTRUCTURA,
   COSTO_WHATSAPP, COSTO_IA, MARKETING o GASTO_BANCARIO, e indicá si
   necesita respaldo o retención por servicio del exterior.
3. Pestañas MIN_Conciliados, MIN_Pendientes_Banco, MIN_Pendientes_Libro
   y MIN_Resumen con el cuadre banco contra libros y una celda de
   control =ROUND(Saldo_Banco_Ajustado - Saldo_Libro_Ajustado, 2) que
   debe dar 0,00.
```

### 3. Revisión fiscal: RCV del SIAT, crédito fiscal e IUE
```text
Actuá como auditor tributario en normativa boliviana. Compará las
ventas y compras registradas de Minerva con el Registro de Compras y
Ventas (RCV) del SIAT del mes.

1. Ventas: cada factura emitida a un cliente (gimnasio, clínica o
   enfermería) tiene que estar en el libro con el mismo CUF, número,
   fecha, NIT y monto. Marcá facturas anuladas en el SIAT que sigan
   como ingreso, y al revés.
2. Compras: facturas del libro que no están en el SIAT (riesgo de
   perder crédito fiscal) y facturas a nombre del NIT de Minerva en el
   SIAT que todavía no se contabilizaron.
3. Gastos del exterior sin factura local (Supabase, hosting, Meta, APIs
   de IA, GitHub): separalos en su propia cuenta y no les calcules
   crédito fiscal. Indicá si corresponde retención IUE a beneficiarios
   del exterior [A VERIFICAR CON CONTADOR].
4. Gastos no deducibles (personales, multas, sin NIT de Minerva):
   severidad ALTA y reclasificación.
5. MIN_Revision_Fiscal: resumen preliminar de IVA e IT del mes
   [A VERIFICAR CON CONTADOR: formularios vigentes] y tabla de
   excepciones (regla, severidad, fila, monto, impacto en Bs, acción).
   Es un borrador para el contador, no una declaración.
```

### 4. Rentabilidad por cliente y revisión del modelo en Excel
```text
Actuá como controller financiero de un SaaS. Usá el modelo de gestión
de Minerva [MINERVA_MODELO_AAAA_MM.xlsx].

Parte A: rentabilidad por cliente.
- Para cada cliente: ingreso neto del mes (sin impuestos de venta),
  costo de WhatsApp (mensajes enviados × tarifa por mensaje × tipo de
  cambio real), costo fijo prorrateado (infraestructura del mes
  dividida entre clientes activos), margen en Bs y en %. Agrupá por
  vertical (gimnasios, clínicas, enfermerías).
- Alertas: margen por debajo del umbral, clientes que mandan muchos más
  avisos de lo normal, y clientes suspendidos o sin pago que igual
  enviaron mensajes (posible falla del control de acceso: avisar al
  equipo técnico).

Parte B: revisión técnica del Excel.
- Números escritos a mano dentro de columnas calculadas, errores
  (#REF!, #DIV/0!, #VALUE!, #N/A), rangos de SUM que dejan filas
  afuera, funciones volátiles y vínculos rotos.
- Los totales del resumen tienen que coincidir al centavo con el
  detalle.
- Entregá MIN_Rentabilidad_Clientes y MIN_Revision_Formulas (hoja,
  celda, fórmula actual, riesgo, fórmula propuesta).
```

## Pendientes antes de activarla
- `[PENDIENTE: confirmar con un contador]` quién firma, qué formularios y qué retenciones aplican a un SaaS con gastos en el exterior.
- `[PENDIENTE: definir]` precio de clínicas y enfermerías.
- `[PENDIENTE: investigar]` si hay competidores de software contable con IA para pymes bolivianas.
- Los datos de mensajes por cliente salen de la tabla de avisos del Hito 4, que todavía no existe.
