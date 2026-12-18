# Tareas: Resultados y partidos

**Módulo:** node  
**Plan:** `plan.md`

- [x] T1 **Rojo**: escribir un test independiente por criterio y ejecutar `npm test`; verificar fallas por funcionalidad ausente.
- [x] T2 **Verde**: implementar en `src/app.ts` y ejecutar `npm test`.
- [x] T3 **Prueba humana**: aprobación explícita de la persona para la respuesta HTTP 400 a cuerpos excesivos, 17-12-2026.
- [x] T4 **E2E**: tras el OK, probar HU-1 con servidor real y ejecutar `npm run e2e`.
- [x] T5 **Cierre y documentación**: actualizar el README, marcar la spec implementada y resumir los resultados.

La revisión independiente no contó con registros verificables del rojo original de T1 ni de la prueba humana completa y su secuencia previa al E2E. La aprobación documentada en T3 corresponde a la comprobación posterior de HTTP 400 para cuerpos excesivos.

La persona aprobó explícitamente la prueba manual de charset y Content-Encoding no admitidos el 17-12-2026, antes de ejecutar el E2E de esta corrección.
