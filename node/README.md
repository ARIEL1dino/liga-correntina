# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

Probar a mano: `npm run dev` (puerto 3000)

`POST /partidos` recibe el ID de un partido pendiente y sus goles, por ejemplo
`{"id":9,"golesLocal":2,"golesVisitante":1}`. `GET /equipos/camba-cua/partidos`
devuelve sus partidos ordenados por fecha e ID, incluidos los pendientes.
Los cuerpos excesivos, los charset y las codificaciones de contenido no admitidos
reciben HTTP 400 con un mensaje de error en JSON.
Para verificar el módulo, ejecutar `npm test`, `npm run e2e` y `npm run typecheck`.
