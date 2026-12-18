# Plan: Tarjeta de partido

**Módulo:** react
**Spec:** `spec.md`

## Archivos de código
- `src/components/TarjetaPartido.tsx`: nuevo componente.
- `src/App.tsx`: integración en la portada. Excepción al límite de un archivo autorizada por la persona.

## Enfoque
- Recibir partido y equipos por props; resolver nombres y estado del resultado para renderizar HTML semántico.
- Mantener la lista existente y renderizar una tarjeta por partido con su ID como clave.
- Cubrir los cuatro criterios con Vitest. Escribir y ejecutar el E2E de la historia principal después del OK de la prueba humana.

## Estándares que aplican
- React funcional, TypeScript estricto, componentes por archivo, props y tipos existentes; sin dependencias nuevas.
- Nombres de dominio en español, límites de funciones y componentes, accesibilidad y resultado comunicado sin depender del color.
- Tests por comportamiento con ID; un E2E para la historia.

## Riesgos y casos borde
- Marcadores parcialmente ausentes, empate y equipo desconocido.
