# Revisión: tarjeta de partido

- **HU-1:** implementada y cubierta por `e2e/partidos.spec.ts`. Playwright informó ambas pruebas aprobadas, pero el proceso se interrumpió durante el cierre; no hay salida final exitosa.
- **CA-1:** cumplido; el test de `TarjetaPartido.test.tsx` cubre ganadores local y visitante, fecha, equipos y marcador.
- **CA-2 y CA-4:** cumplidos y cubiertos por sus respectivos tests en `TarjetaPartido.test.tsx`.
- **CA-3:** implementado, con cobertura incompleta. Falta probar ambos marcadores ausentes y comprobar que no se declaren ganador ni empate tras el segundo `rerender`; la búsqueda exacta de «Ganador» puede no detectar el texto combinado del elemento `strong`.
- **Estándares:** el cálculo de empate y resultado está dentro del componente, aunque `react.md` pide lógica pura fuera de él. Los tests agrupan varias comprobaciones por criterio, en tensión con la regla de una sola cosa por test. El catálogo preexistente contiene nombres de equipos reales.
- **Proceso:** todas las tareas están marcadas. `tasks.md` registra la aprobación humana de T3 y el E2E posterior, sin evidencia independiente de su secuencia. T4 está marcada pese a que el proceso E2E no terminó con salida exitosa.
- No se identificó código exclusivo para superar tests ni cambios funcionales fuera del alcance aprobado. La integración en dos archivos cuenta con excepción registrada en la spec.
- **Conclusión:** revisión pendiente por cobertura de CA-3, estándares y cierre verificable del E2E.
