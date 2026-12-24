# Proposal

## Why

El panel de habilidades aún muestra marcadores de información pendiente y encabezados de ejemplo aunque algunos registros no tengan contenido. Las referencias a una misma habilidad también pueden repetirse o presentar títulos de contexto inconsistentes. Una limpieza guiada por los datos y los identificadores existentes hará más clara la información profesional y permitirá reconocer visualmente las tecnologías.

## What Changes

- Eliminar del sitio el texto `[PENDIENTE]` y ocultar campos o secciones cuyo contenido no esté disponible, sin inventar datos.
- Quitar la sección «Ejemplo de uso» del panel de habilidades y evitar títulos repetidos para una misma habilidad.
- Consolidar las referencias por contexto, con un título claro, un enlace interno a la experiencia o estudio relacionado y un resumen localizado cuando exista. La habilidad APIs REST debe reunir sus contextos confirmados de Mectronics S.A., UNINPAHU y Platzi, incluida la credencial vinculada.
- Añadir iconos de tecnologías en Habilidades, Educación y el panel de procedencia, con un mapa `ICON_MAP` tipado basado en los IDs del catálogo y un fallback sin icono para tecnologías no mapeadas.
- Instalar `@icons-pack/react-simple-icons` para los iconos de marcas, limitado a esas vistas.
- Mostrar esos iconos también junto a las tecnologías configuradas en las tarjetas de Proyectos.
- Revisar los datos y traducciones de ES/EN y registrar en este cambio los elementos incompletos encontrados, su tratamiento y los datos que deban omitirse hasta contar con información confirmada.

La inspección inicial encontró el marcador visible `[PENDIENTE]` y el encabezado «Ejemplo de uso» en `SkillExplorer` y en las traducciones ES/EN. Hay ejemplos sin contenido para C#, React, APIs REST y Context API en registros de experiencia, cursos y certificados; los registros de proyectos no definen ejemplos y el panel también los convierte hoy en marcadores. Hay registros de certificación relacionados con `org`/`period` nulos, aunque las fichas visibles se alimentan de `profile.json`, cuyos certificados tienen emisor, fecha y archivo. El CV público sí existe. OpenGarageFlow no tiene URL de demo y muestra una frase de demo no disponible; ambas deben omitirse, conservando el repositorio. Los registros de curso muestran `completedAt` y URL cuando esos datos existen. El catálogo mezcla tecnologías con marca y conceptos generales; estos últimos requieren fallback de texto. No se encontró otra frase visible de pendiente ni una ruta/traducción faltante en `src` durante esta inspección.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `career-profile`: cambiar la presentación de ejemplos ausentes y el detalle/procedencia de habilidades; añadir iconos de tecnologías en las vistas indicadas.
- `project-showcase`: omitir información de contribución no confirmada sin mostrar marcadores de pendiente.

## Impact

- Componentes de habilidades, educación y su panel de detalle; catálogos y datos de habilidades/estudios; traducciones ES/EN y estilos asociados.
- `package.json` y el archivo de lock de pnpm por la incorporación de `@icons-pack/react-simple-icons`.
- No se modifican rutas públicas ni se agregan iconos a Inicio u otras partes de la interfaz fuera de las vistas indicadas.
