# Tarjeta de partido

**Módulo:** react
**Estado:** implementada

## Problema
La portada no muestra los partidos ni permite identificar sus resultados.

## Decisiones
- Conservar la lista de equipos y mostrar debajo una tarjeta por partido, en el orden de los datos.
- Cada tarjeta muestra fecha, nombres completos, marcador y ganador en negrita con la etiqueta «Ganador».
- Los empates muestran «Empate» sin destacar equipos; si falta algún marcador, muestran «Pendiente».
- Si no se encuentra un equipo, mostrar su identificador.
- Excepción autorizada al límite de un archivo: crear `TarjetaPartido.tsx` e integrarlo en `App.tsx`, como pide el README.

## Historias de usuario
| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | seguidor de la liga | ver cada partido en una tarjeta | conocer su resultado y ganador |

## Criterios de aceptación
| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido finalizado con ganador | se muestra | aparecen la fecha, los nombres de ambos equipos y el marcador; el nombre del ganador aparece en negrita con la etiqueta «Ganador», sea local o visitante |
| CA-2 | HU-1 | un partido empatado | se muestra | aparece el marcador y «Empate», sin destacar equipos |
| CA-3 | HU-1 | falta uno o ambos marcadores | se muestra | aparece «Pendiente», sin declarar ganador ni empate |
| CA-4 | HU-1 | un identificador de equipo no existe | se muestra el partido | aparece ese identificador en lugar del nombre |

## Fuera de alcance
- Edición de partidos, filtros y datos externos.
