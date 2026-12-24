# Design

## Context

See `proposal.md` for motivation. The canonical experience, education, project, and skill records live in `src/data/experiences.json`, `src/data/education.json`, `src/data/projects.json`, and `src/data/skills.json`. Missing career/project examples are represented as null and displayed as `[PENDIENTE]`. The public CV PDF and its preview image currently exist under `public/`; the social-sharing image has not been supplied. The portfolio supports Spanish and English, so the owner can provide facts once in Spanish and the implementation can localize them.

## Goals / Non-Goals

**Goals:**

- Provide a fill-in-place Markdown questionnaire at `docs/portfolio-content-intake.md`.
- List pending examples by their current experience, study, project, and skill context so answers can be mapped back to canonical IDs.
- Collect confirmations and corrections for profile, dates, credentials, project claims, public links/assets, and any text the owner considers inaccurate or unwanted.
- Make it safe to leave an answer unresolved without encouraging invented facts or confidential employer details.

**Non-Goals:**

- Do not modify portfolio data, translations, UI, CV, or metadata as part of the template change.
- Do not infer examples from skill names or public repository code when the owner's own contribution is unclear.
- Do not require the owner to write English translations; the source answer can be in Spanish.

## Decisions

- **Use one Spanish Markdown file with current values prefilled.** This keeps the review in one place and lets the owner identify corrections without searching JSON files. An alternative was separate forms per section, which would fragment related questions.
- **Group example prompts by record and skill.** Use stable IDs in comments/headings and visible skill labels in the prompt. This distinguishes the same skill used in multiple places. An alternative was one answer per skill globally, which would lose context-specific evidence.
- **Ask for a short factual example with context, action, and outcome.** This gives enough evidence to write a concise portfolio example while avoiding invented impact. Metrics, client names, internal system names, credentials, and confidential details remain optional only when the owner confirms they can be public.
- **Separate confirmations, corrections, missing details, and removal requests.** The owner can mark each item `[CONFIRMADO]`, provide a correction, use `[NO APLICA]`, or leave `[PENDIENTE]`. A dedicated “retirar” section captures content considered junk without guessing what should be removed.
- **Call out assets already present.** Ask the owner to confirm that `public/jeisson-rodriguez-cv.pdf` and `public/jeisson-rodriguez-cv-preview.png` are current and approved for public use. Ask whether a separate social-sharing image should be supplied; the CV preview is not assumed to be that image.

## Risks / Trade-offs

- [The form is long because examples are context-specific] → Group entries by experience, study, and project, and allow `[NO APLICA]` for irrelevant examples.
- [The owner may include confidential or private information] → Put a clear instruction above every free-text area to omit employer-internal details and private data.
- [A correction may refer ambiguously to a visible phrase] → Ask for the exact current phrase and exact replacement or removal instruction.

## Migration Plan

Add the Markdown file under a new `docs/` directory. No runtime migration or rollback is needed; removing that one document fully reverts the change.

## Draft of the fillable Markdown document

The document created during apply should follow this draft. Keep the headings and IDs so each answer can be mapped back to its source record. Answers may be written in Spanish; English copy can be translated after the facts are confirmed.

```markdown
# Datos por completar o corregir del portafolio

> Completa lo que conozcas. No inventes métricas ni incluyas nombres, datos o procesos internos de empleadores. Puedes dejar un campo como `[PENDIENTE]`, marcarlo `[NO APLICA]` o escribir `[CONFIRMADO]` si el contenido actual está bien.
>
> Para cada ejemplo, escribe brevemente: qué necesitabas hacer, qué hiciste tú y cuál fue el resultado observable. Si varios puntos comparten el mismo ejemplo, puedes repetir el ID del ejemplo. No hace falta traducirlo al inglés.

## 1. Confirmación rápida del perfil

- Nombre y rol público actuales: [CONFIRMADO / CORRECCIÓN]
- Ciudad/país públicos: [CONFIRMADO / CORRECCIÓN]
- Disponibilidad para trabajar: [CONFIRMADO / CORRECCIÓN]
- Enlaces públicos de GitHub, LinkedIn y contacto por correo: [CONFIRMADOS / RETIRAR ALGUNO / ACTUALIZAR]
- Datos de contacto configurados: [MANTENER / RETIRAR / ACTUALIZAR]
  - Si actualizas, indica el cambio sin pegar aquí datos privados que no deban publicarse.
- Estado de Ingeniería de Desarrollo de Software: actualmente aparece como egresado con diploma en trámite. [CONFIRMADO / CORRECCIÓN]
- Periodo de estudios: 2022–noviembre de 2026. [CONFIRMADO / CORRECCIÓN]

## 2. Ejemplos de habilidades pendientes

En cada fila escribe un ejemplo real y breve, o `[NO APLICA]`. Si el ejemplo ya está cubierto por el texto indicado, escribe `[CONFIRMADO: usar ejemplo existente]`.

### Mectronics S.A. — Practicante / Soporte (diciembre 2024–junio 2025)

<!-- recordId: mectronics-support -->

| Habilidad | Ejemplo real o estado |
|---|---|
| VB.NET | [PENDIENTE] |
| C# | [PENDIENTE] |
| React.js | [PENDIENTE] |
| JavaScript | [PENDIENTE] |
| SQL Server | [PENDIENTE] |
| APIs REST | [PENDIENTE] |
| Git | [PENDIENTE] |
| Documentación técnica | [PENDIENTE] |
| Comunicación | [PENDIENTE] |
| Trabajo en equipo | [PENDIENTE] |
| Aprendizaje rápido | [PENDIENTE] |
| Adaptabilidad | [PENDIENTE] |
| Atención al detalle | [PENDIENTE] |

### Mectronics S.A. — Desarrollador de software junior (junio 2025–julio 2026)

<!-- recordId: mectronics-developer -->

El ejemplo actual de React habla de componentes reutilizables y una pantalla de monitoreo de flota. El de APIs REST habla de endpoints de consulta para más de 100 buses y un endpoint de detalle por bus. Confirma si se pueden mantener o corrige lo necesario.

| Habilidad | Ejemplo real o estado |
|---|---|
| C# | [PENDIENTE] |
| .NET 8 | [PENDIENTE] |
| ASP.NET Core | [PENDIENTE] |
| APIs REST | [CONFIRMAR O CORREGIR EJEMPLO ACTUAL] |
| Migración de WCF a microservicios | [PENDIENTE] |
| SQL Server | [PENDIENTE] |
| Consultas y procedimientos almacenados | [PENDIENTE] |
| React.js | [CONFIRMAR O CORREGIR EJEMPLO ACTUAL] |
| TypeScript | [PENDIENTE] |
| Context API y custom hooks | [PENDIENTE] |
| Componentes reutilizables | [PENDIENTE] |
| Git | [PENDIENTE] |
| Metodologías ágiles | [PENDIENTE] |
| Trabajo en equipo | [PENDIENTE] |
| Comunicación | [PENDIENTE] |
| Resolución de problemas | [PENDIENTE] |
| Responsabilidad | [PENDIENTE] |
| Cumplimiento de plazos | [PENDIENTE] |

### Ambidata PIA — Proyecto universitario, UNINPAHU (enero–junio 2024)

<!-- recordId: ambidata-pia -->

| Habilidad | Ejemplo real o estado |
|---|---|
| Node.js | [PENDIENTE] |
| Express | [PENDIENTE] |
| MongoDB | [PENDIENTE] |
| APIs REST | [PENDIENTE] |
| React.js | [PENDIENTE] |
| Chart.js | [PENDIENTE] |
| Visualización de datos de sensores | [PENDIENTE] |
| Trabajo en equipo | [PENDIENTE] |
| ESP32 | [PENDIENTE] |

### UNINPAHU — Ingeniería de Desarrollo de Software

<!-- recordId: software-engineering -->

| Habilidad | Ejemplo real o estado |
|---|---|
| Fundamentos de programación | [PENDIENTE] |
| Bases de datos | [PENDIENTE] |
| Ingeniería de software | [PENDIENTE] |
| Trabajo en equipo | [PENDIENTE] |
| Comunicación | [PENDIENTE] |

### Platzi — Backend con Node.js y Express

<!-- recordId: platzi-node-express -->

- Fecha o periodo del curso (no está registrado actualmente): [PENDIENTE / NO APLICA]
- ¿Tiene certificado o enlace verificable?: [PENDIENTE / NO APLICA]

| Habilidad | Ejemplo real o estado |
|---|---|
| Node.js | [PENDIENTE] |
| Express | [PENDIENTE] |

### Certificados y cursos

Para los ejemplos de aplicación, basta con describir un ejercicio o proyecto del curso. Si no recuerdas un ejemplo concreto, marca `[NO APLICA]` y el portafolio conservará `[PENDIENTE]`.

| ID de formación | Formación | Habilidad | Ejemplo real o estado |
|---|---|---|---|
| javascript-react | Desarrollador de JavaScript (React) | JavaScript | [PENDIENTE] |
| javascript-react | Desarrollador de JavaScript (React) | React.js | [PENDIENTE] |
| master-react | Master en React | React.js | [PENDIENTE] |
| platzi-frontend-javascript | Ruta de Desarrollo Frontend | JavaScript | [PENDIENTE] |
| platzi-frontend-javascript | Ruta de Desarrollo Frontend | React.js | [PENDIENTE] |
| platzi-frontend-javascript | Ruta de Desarrollo Frontend | Fundamentos web | [PENDIENTE] |
| its-javascript | Especialista en Tecnología de la Información en JavaScript | JavaScript | [PENDIENTE] |
| platzi-html-css-depth | HTML y CSS a Profundidad | HTML | [PENDIENTE] |
| platzi-html-css-depth | HTML y CSS a Profundidad | CSS | [PENDIENTE] |
| platzi-html-css-depth | HTML y CSS a Profundidad | Fundamentos web | [PENDIENTE] |
| platzi-backend-java | Desarrollo Backend con Java | Java | [PENDIENTE] |
| platzi-programming-foundations | Fundamentos de Programación | Fundamentos de programación | [PENDIENTE] |
| platzi-logical-thinking | Pensamiento Lógico | Resolución de problemas | [PENDIENTE] |

### Proyectos

<!-- project IDs: open-garage-flow, keepy-uppy, portfolio-site -->

Describe únicamente tu contribución personal. No asumas que las tecnologías listadas implican que implementaste cada parte.

| Proyecto y habilidad | Ejemplo de lo que hice yo |
|---|---|
| OpenGarageFlow — Next.js | [PENDIENTE] |
| OpenGarageFlow — NestJS | [PENDIENTE] |
| OpenGarageFlow — Prisma | [PENDIENTE] |
| OpenGarageFlow — PostgreSQL | [PENDIENTE] |
| Keepy Uppy — Godot 4 | [PENDIENTE] |
| Keepy Uppy — GDScript | [PENDIENTE] |
| Este portafolio — React.js | [PENDIENTE] |
| Este portafolio — TypeScript | [PENDIENTE] |
| Este portafolio — SCSS | [PENDIENTE] |

## 3. Revisar datos que pueden estar incompletos

Escribe `[CONFIRMADO]` o la corrección exacta.

- Puesto de soporte en Mectronics: Practicante, diciembre 2024–junio 2025. [CONFIRMAR / CORREGIR]
- Puesto de desarrollo en Mectronics: Desarrollador Junior, junio 2025–julio 2026. [CONFIRMAR / CORREGIR]
- Ambidata PIA: proyecto de monitoreo ambiental para temperatura/humedad y seguimiento de cultivos. [CONFIRMAR / CORREGIR]
- Los 10 certificados actuales, su entidad emisora y fecha aparecen en la tabla siguiente para confirmar individualmente.
- Los 10 certificados actuales, su entidad emisora y fecha se muestran en la tabla siguiente para confirmar cada uno por separado.
- Enlaces a los diez certificados: ¿cada uno abre el documento correcto? [CONFIRMAR / INDICAR CUÁL CORREGIR]
- CV público `public/jeisson-rodriguez-cv.pdf`: existe actualmente. ¿Está actualizado y se puede mantener público? [SÍ / NO / REEMPLAZAR]
- Vista previa `public/jeisson-rodriguez-cv-preview.png`: existe actualmente. ¿Corresponde al CV vigente? [SÍ / NO / REEMPLAZAR]
- Imagen para compartir el sitio en redes: no hay una imagen social configurada. [NO NECESITO / VOY A SUMINISTRAR UNA]
  - Archivo o ruta pública, si aplica: [PENDIENTE]
- Curso Platzi Backend con Node.js y Express: no tiene periodo, certificado ni enlace asociado actualmente. Completar arriba si existe alguno.
- Repositorio de OpenGarageFlow: `https://github.com/JeissonR115/OpenGarageFlow`. [CONFIRMAR / CORREGIR]
- Repositorio de Keepy Uppy: `https://github.com/JeissonR115/keepy-uppy`. [CONFIRMAR / CORREGIR]
- Demo de Keepy Uppy: `https://jeissonr115.github.io/keepy-uppy/`. [CONFIRMAR / CORREGIR]

### Confirmación individual de certificados

| Certificado | Entidad actual | Fecha actual | Estado / corrección |
|---|---|---|---|
| Master en React | Udemy | 2026-10-05 | [CONFIRMADO / CORREGIR] |
| Desarrollador de JavaScript (React) | Fundación Carlos Slim / Capacítate para el Empleo | 2025-11-07 | [CONFIRMADO / CORREGIR] |
| Ruta de Desarrollo Frontend con JavaScript | Platzi | 2026-09-08 | [CONFIRMADO / CORREGIR] |
| Especialista en Tecnología de la Información en JavaScript | Certiport / Pearson VUE | 2026-11-18 | [CONFIRMADO / CORREGIR] |
| HTML y CSS a Profundidad | Platzi | 2023-07-11 | [CONFIRMADO / CORREGIR] |
| Desarrollo Backend con Java | Platzi | 2026-10-06 | [CONFIRMADO / CORREGIR] |
| Fundamentos de Programación | Platzi | 2023-08-08 | [CONFIRMADO / CORREGIR] |
| Pensamiento Lógico | Platzi | 2023-02-04 | [CONFIRMADO / CORREGIR] |
| Desarrollo móvil en línea | Fundación Carlos Slim / Capacítate para el Empleo | 2025-11-07 | [CONFIRMADO / CORREGIR] |
| Módulo 1 del programa de Industrias Creativas (Misión TIC 2022) | MinTIC / Universidad Tecnológica de Pereira | 2021-11-18 | [CONFIRMADO / CORREGIR] |


## 4. Corregir, completar o retirar texto

Copia cada frase tal como aparece hoy. Añade una instrucción clara: mantener, reemplazar o retirar.

| Sección / idioma | Texto actual exacto | Acción (MANTENER / REEMPLAZAR / RETIRAR) | Texto nuevo o motivo |
|---|---|---|---|
| [PENDIENTE] | [PENDIENTE] | [PENDIENTE] | [PENDIENTE] |
| [PENDIENTE] | [PENDIENTE] | [PENDIENTE] | [PENDIENTE] |

Si detectaste “basura” (texto repetido, irrelevante o incorrecto), explica dónde aparece y qué debería pasar:

- Ubicación y texto: [PENDIENTE]
- Acción solicitada: [PENDIENTE]

## 5. Aprobación de publicación

- ¿Autorizas publicar los ejemplos que escribiste, después de corregir ortografía y traducirlos fielmente al inglés? [SÍ / NO]
- ¿Hay algún dato que deba mantenerse privado aunque aparezca en un repositorio, CV o certificado? [PENDIENTE]
- Notas finales: [PENDIENTE]
```
