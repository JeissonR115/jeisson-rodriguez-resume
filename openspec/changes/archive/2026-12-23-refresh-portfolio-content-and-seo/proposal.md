# Proposal

## Why

El portafolio tiene llamadas a la acción, textos profesionales, etiquetas y certificados que no reflejan con suficiente claridad las prioridades indicadas para la experiencia de Jeisson. La captura de OpenGarageFlow pierde contenido por el recorte y los metadatos sociales no incluyen una imagen compartible ni el formato grande solicitado.

## What Changes

- En Inicio, dejar como acciones principales «Ver proyectos» y «Ver y descargar CV»; conservar el contacto por correo como enlace secundario.
- En «En qué destaco», priorizar .NET y SQL Server, y sustituir «Código limpio y bien estructurado» por participación en la migración de WCF a microservicios en .NET 8.
- Actualizar la experiencia en español e inglés: cargo «Desarrollador de Software Junior», descripción de practicante según el texto suministrado, tablero de flota y migración WCF destacados, sin nota contractual ni la frase «sin métricas ni información interna». Mostrar como máximo ocho etiquetas técnicas por cada cargo de Mectronics, priorizando habilidades coherentes con los aportes descritos.
- Mostrar el título de Ingeniería de Desarrollo de Software y el estado «Culminada en noviembre de 2026. Diploma en trámite» como datos separados y localizados.
- Mostrar primero cuatro certificados: JavaScript de Certiport, Master en React, JavaScript (React) y Backend con Java. Mantener los demás bajo una expansión «Ver más»; los cursos conservan su sección propia.
- Añadir Next.js, NestJS y PostgreSQL como evidencia de proyectos personales en Habilidades.
- Ajustar solo la galería de OpenGarageFlow para que la captura completa se vea sin recorte y sus flechas no se superpongan al contenido.
- Crear una imagen social pública de 1200 × 630 con la identidad visual y datos confirmados del portafolio; publicar `og:image` con URL absoluta y configurar Twitter `summary_large_image`.
- Mantener los cambios de contenido en ES/EN y editar únicamente los fragmentos pertinentes.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `career-profile`: prioridades de Inicio y Sobre mí, textos/etiquetas de experiencia, estado del título y orden con expansión de certificados.
- `project-showcase`: prioridad de aportes verificados y presentación completa de la galería de OpenGarageFlow.
- `site-metadata`: imagen social de 1200 × 630 con URL absoluta y tarjeta Twitter grande.

## Impact

- Traducciones `src/locales/es` y `src/locales/en`; componentes de Inicio, Sobre mí, Experiencia, Educación, Habilidades y Proyectos; datos relacionales de habilidades; carrusel y estilos de proyectos.
- `index.html`, recursos de metadatos i18n y un nuevo recurso gráfico público para compartir.
- Sin cambios de rutas ni dependencias. La imagen usará el nombre, cargo y marca existentes, sin añadir métricas o afirmaciones profesionales.
