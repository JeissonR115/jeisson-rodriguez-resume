# Jeisson Rodríguez — Portafolio de desarrollador de software

[English](README.md)

Portafolio personal desarrollado con React, TypeScript, Vite y SCSS. Presenta
mi experiencia, proyectos, habilidades y educación en español e inglés, con
temas claro y oscuro.

**Sitio publicado:** [jeissonr115.github.io/jeisson-rodriguez-resume](https://jeissonr115.github.io/jeisson-rodriguez-resume/)

## Tecnologías

- React 19 y TypeScript
- Vite
- React Router con rutas basadas en hash
- i18next y react-i18next
- SCSS

## Estructura del proyecto

```text
src/
├── components/
│   ├── layout/       # Encabezado y pie del sitio
│   └── ui/           # Botones, carrusel, modal, etiquetas y más
├── context/theme/    # Proveedor y hook del tema
├── data/             # Perfil, proyectos, habilidades y enlaces sociales
├── i18n/             # Configuración y tipos de i18next
├── locales/
│   ├── en/           # Archivos de traducción en inglés
│   └── es/           # Archivos de traducción en español
├── pages/            # Páginas Inicio, Sobre mí y Proyectos
├── router/           # Rutas HashRouter y lógica de transiciones
├── services/
│   ├── fab/          # Proveedor y portal del botón de acción flotante
│   └── modal/        # Proveedor y portal de modales
├── styles/           # Estilos globales, reset, tipografía y variables
├── App.tsx           # Diseño compartido de las páginas
└── main.tsx          # Punto de entrada y proveedores de la aplicación
public/               # Recursos públicos, incluidos medios y miniaturas de certificados
```

Los datos factuales del portafolio están en `src/data/`; los textos traducidos
de la interfaz están en los archivos correspondientes de `src/locales/en/` y
`src/locales/es/`.

## Ejecutar localmente

Se requiere Node.js y pnpm.

```bash
pnpm install
pnpm dev
```

Vite muestra la dirección local al iniciar. Las rutas usan hashes; por
ejemplo, `/#/about` y `/#/projects`.

## Comandos

```bash
pnpm build      # Verifica tipos y crea la versión de producción en dist/
pnpm preview    # Previsualiza localmente la versión de producción
pnpm lint       # Ejecuta ESLint
pnpm format     # Formatea el repositorio con Prettier
pnpm generate:certificate-thumbnails # Actualiza vistas previas locales desde Google Drive
pnpm deploy     # Compila y publica dist/ en GitHub Pages
```

El paso previo al despliegue actualiza las miniaturas desde los archivos
públicos de Google Drive. La página carga de forma diferida las imágenes locales
de `public/certificates/`.

El sitio está publicado en GitHub Pages. Los recursos de producción usan la
ruta base `/jeisson-rodriguez-resume/`, configurada en `vite.config.ts`;
el enrutamiento con hash mantiene la navegación compatible con GitHub Pages.
