### Contexto
- Soy desarrollador junior, trabajo solo, en Santa Cruz de la Sierra, Bolivia.
- Cero contactos en el rubro: el primer cliente sale de visitas en frío.
- Sin capital: se financia con preventas o un piloto pagado.
- Prioridad número uno: velocidad. Menos piezas, menos código, menos costo fijo.

### El proyecto
Qué es: SaaS B2B para gimnasios chicos y medianos, boxes de crossfit, estudios de pilates y academias (baile, artes marciales). Controla socios, mensualidades y vencimientos.

Por qué lo hacemos:
- Estos negocios viven de la mensualidad y muchos la controlan con cuaderno, Excel o memoria. [SUPUESTO]
- Resultado: socios vencidos que siguen entrando, cobros olvidados y un dueño que no sabe cuánto le deben. [SUPUESTO]
- Elegimos este rubro porque el sistema toca directo la plata, el dueño es quien paga y quien lo usa, y el MVP no exige facturación SIAT, inventario ni datos clínicos.

Para qué sirve: no vendemos "software para gimnasios", vendemos mensualidades cobradas. El dueño sabe en 10 segundos quién debe, y el sistema avisa solo antes de cada vencimiento.

### Cómo lo haremos (fases con criterio de salida)
- Fase 0, Validación (sin código): visitar 10 negocios.
  Salida: al menos 3 aceptan pagar un piloto o preventa.
  Si no se cumple, se replantea el nicho.
- Fase 1, Piloto: MVP para 1 a 3 negocios pagando.
  Salida: lo usan 4 semanas seguidas sin que yo esté encima.
- Fase 2, Producto: varios clientes, cobro mensual y alta de clientes sin intervención mía.

### Alcance del MVP
Sí incluye:
1. Socios: alta, edición, baja y búsqueda rápida.
2. Planes: mensual, trimestral, por clases.
3. Registro de pagos con fecha de vencimiento calculada.
4. Control de ingreso: buscar al socio y ver al instante si está al día.
5. Aviso automático de vencimiento por WhatsApp.
6. Panel del dueño: quién debe, quién vence esta semana, ingresos del mes.

No incluye: facturación SIAT, rutinas o entrenamientos, app nativa, pagos online integrados, venta de productos, ni hardware de acceso (molinetes, huella).

### Stack (decidido, con su porqué)
Principio: monolito, un solo lenguaje, un solo repo, un solo deploy.
- Lenguaje: TypeScript estricto (cero any).
- App: Next.js (última versión estable, App Router). Frontend y backend juntos; las rutas de servidor reciben el webhook de WhatsApp.
- UI: Tailwind CSS + shadcn/ui, pensada primero para celular e instalable como PWA.
- Datos y login: Supabase (PostgreSQL + Auth). Multi-tenant con tenant_id en cada tabla y Row Level Security.
- Acceso a datos: cliente de Supabase con tipos generados y migraciones SQL versionadas.
- Validación: Zod en formularios y en cada entrada del servidor.
- Tareas programadas: proceso diario que detecta vencimientos y dispara avisos (pg_cron de Supabase o cron del hosting: decidir en un ADR).
- WhatsApp: solo la Cloud API oficial de Meta. Prohibidas las APIs no oficiales por riesgo de baneo del número del cliente.
- Hosting: Vercel para la app, Supabase para la base. Plan gratuito en el piloto, plan pago con backups desde el primer cliente que paga.
- Cobro a clientes: en bolivianos, por QR. Precio pendiente de validar.
- El código vivirá en otro repositorio; esta wiki es la fuente de verdad de las decisiones.

Descartado: React + .NET por separado y cualquier API de WhatsApp no oficial.

