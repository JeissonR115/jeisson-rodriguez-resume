# Proposal

## Why

Algunos elementos de Inicio, Sobre mí, Proyectos y Habilidades ocupan más espacio del disponible en ciertos tamaños de pantalla. El usuario quiere que el contenido se adapte al viewport y que la decoración pueda reducirse u ocultarse, especialmente en celulares, conservando el desplazamiento natural del navegador.

## What Changes

- Ajustar el tamaño, espaciado y distribución de los elementos de las cuatro páginas según el espacio disponible.
- Reducir u ocultar primero elementos decorativos, como el cubo de Sobre mí y la terminal de Inicio, en pantallas pequeñas.
- Mantener disponibles el contenido principal, los enlaces, los controles de habilidades y las acciones de proyectos.
- Dejar que el contenido fluya normalmente: si aún supera el viewport, la página conserva su scroll natural. No bloquear el desplazamiento ni recortar contenido esencial.
- Evitar un modo global o por ruta que fije la página a `100vh` o fuerce `overflow: hidden`.

## Capabilities

### New Capabilities

- `single-screen-layout`: define cómo los elementos se compactan o reducen para ajustarse al espacio visible, sin exigir scroll cero ni impedir el desplazamiento natural.

### Modified Capabilities

Ninguna. Las capacidades existentes describen navegación y contenido; esta capacidad cubre la adaptación de su composición al espacio disponible.

## Impact

- Interfaz: estilos de Inicio, Sobre mí, Proyectos y Habilidades; se puede ajustar el shell únicamente si hace falta para evitar recortes, sin bloquear el scroll.
- Especificación: `openspec/changes/single-screen-primary-pages/specs/single-screen-layout/spec.md`.
- Sin dependencias nuevas ni cambios a rutas o datos del perfil.
