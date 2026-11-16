---
titulo: "Arquitectura: Multi-tenant y Row Level Security (RLS)"
tipo: arquitectura
fuentes:
  - raw/fundacion/2026-11-13-plan-fundacional.md
relacionadas:
  - "[[modelo-datos]]"
  - "[[seguridad]]"
  - "[[ADR-002-alcance-mvp-planes-roles-y-pagos]]"
  - "[[ADR-004-datos-supabase-rls-y-zod]]"
creado: 2026-11-13
actualizado: 2026-11-13
confianza: media
---

**Por qué existe:** Garantiza que cada gimnasio solo pueda leer y escribir sus propios datos, y que `recepcion` no acceda a los ingresos totales del mes.
**Para qué sirve:** Definir las reglas de aislamiento por `tenant_id` y rol en PostgreSQL antes de implementar consultas o endpoints.
**Cómo se usa:** Traducir a migraciones SQL en Fase 1 y auditar cada nueva tabla contra estas reglas.

## Estrategia de aislamiento
1. **Columna obligatoria:** Toda tabla de negocio tiene `tenant_id` ([[ADR-004-datos-supabase-rls-y-zod]]).
2. **RLS activo siempre:** `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` en todas las tablas de negocio; sin política explícita, el acceso es denegado por defecto.
3. **Resolución de pertenencia y rol:** Se usan funciones auxiliares `SECURITY DEFINER` (o claims verificados) que consultan `tenant_users` para el `auth.uid()` actual:
   - `current_user_tenant_ids()` -> devuelve los `tenant_id` activos del usuario.
   - `current_user_role(p_tenant_id)` -> devuelve `'dueno'` o `'recepcion'` si está activo.

## Matriz de permisos por tabla y rol (borrador)

| Tabla | `dueno` | `recepcion` | `service_role` (solo servidor) |
| --- | --- | --- | --- |
| `tenants` | `SELECT`, `UPDATE` (datos propios, no `estado_suscripcion`) | `SELECT` (solo nombre/contacto) | Total (conciliación manual / admin) |
| `tenant_users` | `SELECT`, `INSERT`, `UPDATE` (su tenant) | `SELECT` (solo su propia fila) | Total |
| `planes` | `SELECT`, `INSERT`, `UPDATE` | `SELECT` (planes activos) | Total |
| `socios` | `SELECT`, `INSERT`, `UPDATE` | `SELECT`, `INSERT`, `UPDATE` | Total |
| `pagos` | `SELECT` (todos), `INSERT` | `INSERT` (registrar pago), `SELECT` restringido | Total |
| `notificaciones_whatsapp` | `SELECT` (su tenant) | `SELECT` (estado de aviso por socio) | `INSERT`, `UPDATE` (cron y webhook) |

> **Ajuste para el Hito 1 (2026-11-15, [[T04-migracion-base-rls]]):** la primera migración es más restrictiva que esta matriz. `dueno` no puede insertar ni modificar `tenant_users` (el alta de usuarios se hace con `service_role` desde un script de admin hasta que exista una pantalla de usuarios), y `recepcion` puede leer la fila completa de su `tenant` porque RLS no filtra columnas. La matriz se actualiza cuando la T04 quede aprobada.

> **Nota crítica sobre `recepcion` y `pagos`:** Si `recepcion` puede hacer `SELECT` libre sobre `pagos`, podría sumar los montos del mes desde el cliente o devtools. Por eso, en el MVP:
> - El panel de **ingresos del mes** solo se consulta vía ruta de servidor / RPC que verifica `rol = 'dueno'`.
> - Para `recepcion`, el estado del socio en control de ingreso se lee desde `socios.fecha_vencimiento_actual` (sin exponer `monto_bs` históricos de otros pagos).

## Borrador conceptual de políticas RLS

```sql
-- Ejemplo conceptual (no código final): aislamiento base por tenant
CREATE POLICY "tenant_isolation_select" ON socios
FOR SELECT USING (
  tenant_id IN (SELECT tenant_id FROM tenant_users WHERE user_id = auth.uid() AND activo = true)
);

-- Ejemplo conceptual: solo dueño consulta resumen/listado completo de pagos
CREATE POLICY "pagos_select_solo_dueno" ON pagos
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM tenant_users
    WHERE user_id = auth.uid()
      AND tenant_id = pagos.tenant_id
      AND rol = 'dueno'
      AND activo = true
  )
);
```

## Dependencias de supuestos abiertos (`S-xx`)
- **`S-04` (Dos roles `dueno` y `recepcion`):**
  - Si las entrevistas revelan que el dueño es el único usuario en el 100% de los casos, se simplifican las restricciones de `recepcion`, aunque mantener la separación `dueno`/`recepcion` es barato y seguro.
  - Si aparece un rol `profesor` que solo ve si el socio está al día pero **no** puede registrar pagos ni crear socios, habrá que restringir `INSERT`/`UPDATE` en `socios` y `pagos` solo a `dueno` y `recepcion`.
- **`S-07` (Pagos parciales / adelantos):** Si `recepcion` necesitara ver cuánto debe exactamente un socio en cuotas, habrá que exponer un saldo por socio sin exponer el total facturado del mes del gimnasio.

