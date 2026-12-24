# Proposal

## Why

El cubo decorativo de la sección About no se representa correctamente en Firefox, por lo que su recurso visual principal pierde el efecto tridimensional en ese navegador. Además, sus caras vacías no muestran el tema de programación presente en el resto de la sección.

## What Changes

- Corregir la representación del cubo de About en Firefox y mantener su presentación en otros navegadores.
- Mostrar un símbolo breve de programación en cada una de las seis caras, manteniendo el cubo como contenido puramente decorativo.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `decorative-elements`: las figuras cúbicas deben conservar su forma tridimensional en Firefox y permitir glifos de programación decorativos en cada cara.

## Impact

- Componentes compartidos y estilos de `src/components/decor/`.
- Uso del cubo en `src/pages/about/AboutSection.tsx` y sus estilos.
- Sin cambios previstos a rutas, dependencias o contenido traducible.
