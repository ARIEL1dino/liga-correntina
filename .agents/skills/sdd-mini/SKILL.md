---
name: sdd-mini
description: Flujo SDD corto con TDD para la tarea de un módulo. Usar cuando piden una feature o un cambio de comportamiento, o dicen "sdd", "arranquemos" o "hacer la tarea".
---

# SDD mini

Tu trabajo, sin contar la espera de la persona, tiene que entrar en **5 minutos**.
Hay solo tres pausas: las preguntas, la aprobación de la spec y la prueba humana.

## Para no tardar

- Leé solo el README del módulo y los archivos que nombra. No recorras el repo.
- Las dependencias ya están instaladas: no instales ni actualices nada.
- Máximo 2 historias de usuario y 4 criterios de aceptación. Un test por criterio, un E2E por historia.
- Plan y tareas: media página entre los dos.
- Un solo archivo de código, más los tests. Sin refactors ni capas. Documentación: solo la de la T5.
- Sin subagentes, salvo que la persona pida `planificador`, `testeador` o `codeador`.
- Leé `docs/estandares/general.md` y el del módulo antes de escribir test o código. Nada más de `docs/`.

## Pasos

1. **Grill.** Si no sabés el módulo, preguntalo junto con lo demás. Usá la skill `grill-me`.
   **PARAR.**
2. **Spec.** Creá la carpeta `<modulo>/specs/<nombre>/` y copiá las plantillas de `docs/`:
   `spec-plantilla.md` → `spec.md`, `plan-plantilla.md` → `plan.md`, `tasks-plantilla.md` → `tasks.md`.
   Completá los tres (spec en menos de media página). Pedí el OK de la spec. **PARAR.**
   Desde acá no frenes hasta la prueba humana.
3. **Rojo.** Tarea T1 de `tasks.md`. Un test por criterio, con su ID en el nombre (`CA-1`). Corré los
   tests una vez: tienen que fallar porque falta la funcionalidad.
4. **Verde.** Tarea T2. Código mínimo para que pasen. Corré los tests.
5. **Prueba humana.** Tarea T3. Decí en menos de 5 líneas cómo probarlo a mano (comando y qué ver).
   **PARAR** hasta que la persona dé el OK. No escribas E2E antes. Si no da el OK, corregí y volvé a
   este paso.
6. **E2E.** Tarea T4, solo con el OK. Una prueba de punta a punta por historia de usuario, con su ID
   (`HU-1`). Corrélas.
7. **Cierre y documentación.** Tarea T5. Agregá al `README.md` del módulo, en pocas líneas, qué hace
   lo nuevo y cómo probarlo. Pasá `spec.md` a `implementada`. Resumen en menos de 8 líneas: criterios
   e historias que pasan.

Marcá cada tarea `[x]` en `tasks.md` al terminar. La T3 la marca la persona (o vos, cuando dice OK).

Si un test falla dos veces por la misma causa, explicá el problema y preguntá.
