# Estándares: node/

Stack: Express, TypeScript, Vitest. Además de [general.md](general.md).

## Nombres

| Qué | Formato | Ejemplo |
|---|---|---|
| Archivos de código | `camelCase.ts` | `tabla.ts` |
| Rutas | `<recurso>.routes.ts` | `equipos.routes.ts` |
| Test | `tests/<tema>.test.ts` | `equipos.test.ts` |
| E2E | `e2e/<tema>.e2e.test.ts` | `equipos.e2e.test.ts` |
| Variables y funciones | `camelCase` | `buscarEquipo` |
| Tipos | `PascalCase` | `Partido` |
| Constantes | `UPPER_SNAKE_CASE` | `PUERTO_POR_DEFECTO` |
| URLs | plural, minúscula, sin verbos | `/equipos`, `/partidos` |

## Arquitectura

```
src/
  app.ts        crea y exporta `app` (sin `listen`)
  server.ts     solo `app.listen`
  data/         JSON de ejemplo
  <recurso>.routes.ts   handlers de un recurso
tests/          pruebas con supertest sobre `app`
e2e/            servidor levantado de verdad
```

- `app.ts` nunca llama a `listen`: así los tests importan `app`.
- Handler: valida entrada, llama a una función de lógica, responde. Sin cálculos adentro.
- Datos en memoria; se reinician con el servidor.

## API

- JSON siempre. Status correctos: 200, 201, 400 (entrada inválida), 404 (no existe).
- Error: `{ "error": "mensaje en español" }`.
- Se valida el body y los parámetros antes de usarlos.
- Handler: máximo 20 líneas.

## TypeScript

- `strict` activo. Prohibido `any`.
- Parámetros no usados con guion bajo (`_req`).

## Tests

- Vitest + supertest contra `app`, sin abrir puerto.
- Comandos: `npm test`, `npm run e2e`.

## Validaciones e integridad de datos

- Utilizar retornos tempranos para evitar anidamientos innecesarios.
- Validar los datos recibidos antes de realizar cualquier modificación del estado en memoria.
- Los valores numéricos deben respetar el tipo y el rango definidos por la especificación.
- Rechazar valores no finitos cuando se esperan datos numéricos.
- Los mensajes de error deben ser claros, descriptivos y estar escritos en español.

## Seguridad de tipos

- Utilizar `unknown` cuando corresponda trabajar con datos externos cuyo tipo todavía no se ha validado.
- Comprobar los tipos antes de utilizar los datos recibidos.
- Evitar conversiones implícitas que puedan ocultar errores de validación.

## Calidad y mantenimiento

- Priorizar la legibilidad y la simplicidad por encima de soluciones innecesariamente complejas.
- Evitar la duplicación de lógica.
- Mantener nombres descriptivos y coherentes con el dominio del problema.
- No implementar funcionalidades adicionales que no estén contempladas en la especificación aprobada.

## Calidad de las pruebas

- Considerar los casos límite y las entradas inválidas al definir los criterios de aceptación.
- Mantener la correspondencia entre cada prueba y su criterio de aceptación.
- Restablecer el estado en memoria cuando sea necesario para garantizar la independencia de las pruebas.
- Verificar que los nuevos tests fallen por la ausencia de la funcionalidad y no por errores de configuración.