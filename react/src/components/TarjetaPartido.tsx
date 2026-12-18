import type { Equipo, Partido } from '../types'

function nombreEquipo(id: string, equipos: Equipo[]) {
  return equipos.find((equipo) => equipo.id === id)?.nombre ?? id
}

function nombreConResultado(nombre: string, esGanador: boolean) {
  return esGanador ? <strong><span>{nombre}</span> — Ganador</strong> : <span>{nombre}</span>
}

export function TarjetaPartido({ partido, equipos }: { partido: Partido; equipos: Equipo[] }) {
  const { golesLocal, golesVisitante } = partido
  const hayResultado = golesLocal !== null && golesVisitante !== null
  const esEmpate = hayResultado && golesLocal === golesVisitante

  return (
    <article aria-label={`Partido de la fecha ${partido.fecha}`}>
      <p>Fecha {partido.fecha}</p>
      <p>{nombreConResultado(nombreEquipo(partido.local, equipos), hayResultado && golesLocal > golesVisitante)}</p>
      <p>{hayResultado ? `${golesLocal} - ${golesVisitante}` : 'Pendiente'}</p>
      <p>{nombreConResultado(nombreEquipo(partido.visitante, equipos), hayResultado && golesVisitante > golesLocal)}</p>
      {esEmpate && <p>Empate</p>}
    </article>
  )
}
