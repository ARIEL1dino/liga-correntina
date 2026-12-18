# Plan: Resultados y partidos

**Módulo:** node  
**Spec:** `spec.md`

## Archivo de código
- `src/app.ts`.

## Enfoque
- Validar entradas antes de modificar el fixture; actualizar el partido pendiente y filtrar y ordenar las consultas.
- Probar con Vitest y supertest, aislando el estado. Después del OK humano, ejecutar un E2E del flujo completo.

## Estándares que aplican
- JSON y errores en español, TypeScript estricto, handlers de hasta 20 líneas, archivo de hasta 150 líneas y sin dependencias nuevas.

## Riesgos y casos borde
- JSON malformado, números fuera de rango, partidos resueltos y equipos desconocidos.
