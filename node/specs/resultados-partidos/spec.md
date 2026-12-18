# Resultados y partidos

**Módulo:** node  
**Estado:** implementada

## Problema
Se necesita cargar resultados de partidos pendientes y consultar los partidos de un equipo.

## Decisiones
- El POST recibe exactamente `id`, `golesLocal` y `golesVisitante`. El ID es un entero seguro positivo y los goles son enteros seguros no negativos. La fecha y los equipos provienen del fixture.
- Los datos viven en memoria hasta reiniciar el servidor. Todos los errores de ambos endpoints utilizan el formato JSON `{"error":"mensaje en español"}` con un mensaje descriptivo en español.
- Una solicitud con cuerpo excesivo devuelve HTTP 400 con el formato de error acordado.
- El ID de equipo contiene segmentos de minúsculas ASCII y dígitos separados por guiones simples.

## Historias de usuario
| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | persona usuaria | cargar un resultado y consultar los partidos de un equipo | conocer sus partidos y resultados |

## Criterios de aceptación
| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido pendiente | envío un POST válido | responde 200 con el partido completo actualizado y conserva el resultado en memoria |
| CA-2 | HU-1 | una solicitud POST | envío JSON malformado, campos faltantes o extra, cadenas numéricas, otros tipos o valores inválidos, o un partido ya resuelto, incluso con el mismo marcador | responde 400 sin modificar el estado; si el ID válido no existe, responde 404. Todos los errores usan el formato JSON acordado |
| CA-3 | HU-1 | un equipo existente | consulto sus partidos | responde 200 con un array de partidos como local o visitante, incluidos los pendientes, ordenados por fecha e ID ascendentes; si no hay partidos devuelve `[]` |
| CA-4 | HU-1 | un ID de equipo | consulto sus partidos | responde HTTP 400 si el identificador tiene formato inválido y HTTP 404 si tiene formato válido pero el equipo no existe en el catálogo. Ambos errores usan el formato JSON acordado |

## Fuera de alcance
- Persistencia entre reinicios y modificación de resultados ya cargados.
