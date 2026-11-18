---
titulo: "ADR-015: Pagos registrados solo con una función de base"
tipo: decision
estado: aceptada
fuentes: []
relacionadas:
  - "[[ADR-012-regla-de-vigencias-y-renovacion]]"
  - "[[ADR-007-zona-horaria-utc-la-paz]]"
  - "[[modelo-datos]]"
  - "[[T13-tablas-nucleo]]"
  - "[[T14-servidor-nucleo]]"
creado: 2026-11-18
actualizado: 2026-11-18
confianza: media
---

**Por qué existe:** Registrar un pago escribe en dos tablas: `pagos` y `socios.fecha_vencimiento_actual`. Además, las fechas del período no pueden quedar a criterio de quien llama.
**Para qué sirve:** Fija dónde vive el cálculo de vigencias al guardar y cómo se protege el registro de pagos.
**Cómo se usa:** Contrato de [[T13-tablas-nucleo]] (SQL) y [[T14-servidor-nucleo]] (acciones de servidor).

## Contexto
El plan pedía `POST /api/pagos` calculando las fechas en TypeScript. Con RLS, cualquier usuario con sesión puede llamar a la API de Supabase directo. Si `pagos` admitiera INSERT, una recepcionista podría cargar fechas inventadas o un pago sin actualizar al socio.

## Opciones consideradas
1. **INSERT directo con RLS y fechas desde TypeScript:** simple, pero no es atómico y confía en las fechas que manda el cliente.
2. **API con la service role:** atómica desde el servidor, pero usa la clave que saltea RLS en una ruta de usuario, y `AGENTS.md` lo prohíbe.
3. **Función `registrar_pago` (security definer) que calcula las fechas en SQL**, con verificación cruzada contra `calcularVigencia` de TypeScript.

## Decisión
Opción 3. `pagos` no admite INSERT, UPDATE ni DELETE de `authenticated`. `registrar_pago(socio, plan, método, monto?)` hace todo en una transacción:
- bloquea la fila del socio;
- verifica que quien llama sea miembro activo del gimnasio del socio, y que el plan sea del mismo gimnasio y esté activo;
- calcula el período con `calcular_periodo` y `hoy_la_paz` (la regla de [[ADR-012-regla-de-vigencias-y-renovacion]]);
- inserta el pago y actualiza el vencimiento del socio.

La regla queda escrita dos veces, en SQL y en TypeScript (`src/lib/vigencia`). Una prueba de integración compara las dos implementaciones en 12 casos o más. La página llama a la función desde una acción de servidor (no hay `/api/pagos`).

## Consecuencias
- **Positivas:** el pago y el vencimiento nunca quedan desfasados; dos pagos simultáneos del mismo socio no se pisan; nadie puede inventar fechas, ni siquiera llamando a la API directo.
- **Negativas (lo que sacrificamos):** la regla de vigencias existe en dos lenguajes, y la prueba cruzada es lo único que las mantiene iguales. Para anular un pago mal cargado hará falta otra función (fuera del Hito 2).

## Supuestos de los que depende
- **`S-07`:** solo planes por fecha y pagos completos. Con paquetes por clases o pagos parciales, la función cambia.
