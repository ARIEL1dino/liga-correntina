---
name: grill-me
description: Entrevista que pregunta todo de una vez antes de escribir la spec. Usar cuando el usuario dice "grill me" o trae un pedido con decisiones sin tomar.
---

# Grill me

Versión reducida de la skill grill-me de Matt Pocock (https://www.aihero.dev/skills-grill-me).

1. Leé solo el README del módulo y los archivos que nombra. No preguntes lo que podés leer.
2. Preguntá **todo de una sola vez**: cada decisión que cambia el resultado (datos de entrada,
   casos borde, errores, qué se devuelve, qué queda afuera). Entre 4 y 8 preguntas.
3. Numeralas, una línea cada una, con tu respuesta recomendada. Cerrá con:
   "Respondé `ok` para aceptar todo, o solo los números que quieras cambiar".
4. Esperá la respuesta. **No hay segunda ronda**: lo que quede menor, elegí lo más simple y
   anotalo como supuesto en la spec.
