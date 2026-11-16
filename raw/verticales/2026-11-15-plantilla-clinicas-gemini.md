# Plantilla "SaaS Agendamiento Médico" (generada por Gemini)

> Origen: texto pegado por el fundador en la sesión del 2026-11-15. Lo generó Gemini como plantilla genérica; no proviene de entrevistas ni de datos de mercado. Guardado por el mantenedor de la wiki a pedido del fundador.

1. Reglas de Sistema para tus Agentes (CLAUDE.md)
Guardá este archivo en la raíz de tu repositorio (o dentro de la carpeta /docs de tu bóveda). Cada vez que le tires un audio transcrito, un volcán de ideas o una definición técnica a tu agente, va a procesar y archivar todo bajo estas reglas sin generar basura.

# Context Engineering & Knowledge Rules (SaaS Agendamiento Médico)

## 1. Filosofía Operativa
- **Files over Apps:** Toda la documentación vive en Markdown plano dentro de `/docs`. Cero dependencias de plugins propietarios.
- **Estilo Telegráfico (Cero Relleno):** Prohibido redactar párrafos introductorios, conclusiones genéricas o prosa decorativa. Usá exclusivamente listas con viñetas, bloques de código, esquemas JSON/SQL y citas textuales.
- **Atomicidad:** Una nota = un solo concepto, una sola entrevista o una sola decisión técnica.

## 2. Arquitectura Plana del Vault (`/docs`)
No creés subcarpetas temáticas profundas. Todo archivo generado debe ir únicamente a uno de estos cuatro directorios:
- `docs/notes/` -> Especificaciones técnicas, decisiones de arquitectura (ADR) y reglas de negocio.
- `docs/references/` -> Entidades externas: perfiles de clínicas, doctores entrevistados y proveedores de APIs (ej. Meta WhatsApp Cloud, Evolution API).
- `docs/daily/` -> Registros cronológicos de avance, bloqueos y tareas pendientes (`YYYY-MM-DD.md`).
- `docs/templates/` -> Plantillas base con metadatos YAML.

## 3. Reglas de Enlazado y Metadatos
- **Frontmatter Obligatorio:** Ningún archivo se crea sin su bloque YAML completo basado en `docs/templates/`.
- **Wikilinks Automáticos:** Envolvé siempre en `[[Corchetes]]` cualquier nombre de doctor, clínica, tecnología o regla de negocio clave (ej. `[[Dr. Carlos Mendez]]`, `[[Concurrencia Turnos]]`), aunque la nota destino aún no exista (*unresolved links*).
- **Nomenclatura de Archivos:** `kebab-case` estricto sin tildes ni caracteres especiales (ej. `entrevista-clinica-dental-sur.md`).

## 4. Guardrails del Alcance (MVP)
- **Foco Único:** Agenda multi-doctor + control de concurrencia + recordatorios/confirmación automática por WhatsApp 24h antes.
- **Fuera de Alcance:** Si en alguna sesión surge mención a facturación electrónica (SIAT), historias clínicas complejas, odontogramas o inventario, etiquetalo inmediatamente como `alcance: post-mvp` y no lo incluyas en las especificaciones activas.

2. Los 3 Templates Estandarizados con YAML
Guardá estas tres plantillas en docs/templates/. Las propiedades están diseñadas para que cuando abrís Obsidian Bases, tengas un CRM comercial y un tablero de ingeniería filtrables sin escribir una línea de código.

A. tpl-entrevista-clinica.md (CRM de Validación)

```markdown
---
categoria: referencia-clinica
fecha: YYYY-MM-DD
clinica: "Nombre de la Clínica"
contacto: "[[Nombre del Doctor o Dueño]]"
especialidad: dental # dental | estetica | medicina-general
estado: entrevistado # entrevistado | interesado | preventa-pagada | descartado
ticket_promedio_bs: 0
faltas_semanales: 0
herramienta_actual: "Cuaderno / WhatsApp Web"
disposicion_pago_usd: 0
tags: [validacion, crm, santa-cruz]
---

# [[Nombre de la Clínica]]

## Datos Duros del Dolor
- **Proceso actual de confirmación:**
- **Tiempo perdido en recepción:**
- **Impacto económico estimado por semana:**

## Citas Textuales Clave
> "Pegar aquí las frases exactas que dijo el dueño sobre su frustración con los pacientes que faltan."

## Objeciones Detectadas
-

## Próximo Paso
- [ ] Acción concreta con fecha
```

B. tpl-especificacion-tecnica.md (Reglas del Producto)

```markdown
---
categoria: especificacion
modulo: agenda # agenda | whatsapp-worker | auth | multi-tenant
alcance: mvp # mvp | post-mvp
estado: borrador # borrador | aprobado | implementado
tags: [spec, arquitectura, backend, frontend]
---

# Especificación: [Nombre del Módulo o Feature]

## Regla de Negocio
-

## Contrato de Datos / Modelo
// Definir interfaces estrictas o esquema SQL aquí

## Manejo de Concurrencia y Seguridad
- Aislamiento Tenant:
- Bloqueos / Transacciones:

## Casos Borde (Edge Cases)
```

C. tpl-decision-arquitectura.md (ADR - Para que la IA no cambie de opinión)

```markdown
---
categoria: adr
fecha: YYYY-MM-DD
estado: aceptada # propuesta | aceptada | reemplazada
tags: [adr, decision-tecnica]
---

# ADR: [Título Corto de la Decisión]

## Contexto y Problema
- Qué problema técnico o de negocio estamos resolviendo (ej. costo por mensaje de WhatsApp).

## Decisión Tomada
- Qué elegimos exactamente y por qué.

## Trade-offs (Lo que sacrificamos)
- Qué desventaja aceptamos al tomar esta decisión.
```

3. Guion de Entrevista de Calle (4 Preguntas al Hueso)
Regla de oro para cuando entres a un consultorio dental o de estética en Santa Cruz: no vas a vender software, vas a pedir consejo como estudiante/desarrollador que está investigando cómo operan las clínicas. Si sacás el discurso de ventas, se ponen a la defensiva y te mienten por cortesía.

Poné tu teléfono a grabar audio (con permiso, o dejalo sobre el mostrador como nota de voz rápida al salir) y tirá estas 4 preguntas en formato charla casual:

Para medir el dolor real sin sugerir la respuesta:

"Doctor, de cada 10 pacientes que le agendan turno para la semana, ¿cuántos más o menos le clavan el visto y no aparecen sin avisar?"

Para calcular cuánto dinero pierden (tu argumento de venta futuro):

"Cuando un paciente le falta a última hora a una sesión de ortodoncia o tratamiento, ¿logran meter a otro rápido o esa hora de sillón y equipo queda muerta?"

Para ver cómo parchan el problema hoy (fricción operativa):

"¿Cómo hace su recepcionista hoy para que no se olviden? ¿Les escribe uno por uno por WhatsApp el día anterior? ¿Cuánto tiempo le consume eso?"

La pregunta del dinero (validación de precio sin vender):

"Si existiera algo súper simple conectado a su WhatsApp que le escriba solo a todos los pacientes 24 horas antes, y si alguno cancela le avise al instante para rellenar el hueco... ¿le resolvería un problema real o ya lo tienen cubierto? ¿Cuánto vería razonable pagar al mes por quitarse ese peso de encima?"

Flujo post-entrevista: Apenas salís del consultorio, le pasás la transcripción del audio a tu agente con una sola orden: "Procesá esta entrevista usando tpl-entrevista-clinica.md y guardala en docs/references/". En 5 segundos tenés tu base de datos comercial actualizada.
