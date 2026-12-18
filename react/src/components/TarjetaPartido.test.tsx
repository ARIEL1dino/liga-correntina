import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TarjetaPartido } from './TarjetaPartido'

const equipos = [{ id: 'local', nombre: 'Equipo Local' }, { id: 'visitante', nombre: 'Equipo Visitante' }]
const partido = { id: 1, fecha: 2, local: 'local', visitante: 'visitante', golesLocal: 2, golesVisitante: 1 }

describe('TarjetaPartido', () => {
  it('CA-1 muestra fecha, equipos, marcador y destaca al ganador local o visitante', () => {
    const { rerender } = render(<TarjetaPartido partido={partido} equipos={equipos} />)
    expect(screen.getByText('Fecha 2')).toBeInTheDocument()
    expect(screen.getByText('Equipo Visitante')).toBeInTheDocument()
    expect(screen.getByText('2 - 1')).toBeInTheDocument()
    expect(screen.getByText('Equipo Local').closest('strong')).toHaveTextContent('Ganador')
    rerender(<TarjetaPartido partido={{ ...partido, golesLocal: 0, golesVisitante: 1 }} equipos={equipos} />)
    expect(screen.getByText('Equipo Visitante').closest('strong')).toHaveTextContent('Ganador')
  })

  it('CA-2 muestra empate y marcador sin destacar equipos', () => {
    render(<TarjetaPartido partido={{ ...partido, golesLocal: 1 }} equipos={equipos} />)
    expect(screen.getByText('1 - 1')).toBeInTheDocument()
    expect(screen.getByText('Empate')).toBeInTheDocument()
    expect(screen.getByText('Equipo Local').closest('strong')).toBeNull()
    expect(screen.getByText('Equipo Visitante').closest('strong')).toBeNull()
  })

  it('CA-3 muestra pendiente si falta cualquier marcador', () => {
    const { rerender } = render(<TarjetaPartido partido={{ ...partido, golesLocal: null }} equipos={equipos} />)
    expect(screen.getByText('Pendiente')).toBeInTheDocument()
    expect(screen.queryByText('Ganador')).not.toBeInTheDocument()
    expect(screen.queryByText('Empate')).not.toBeInTheDocument()
    rerender(<TarjetaPartido partido={{ ...partido, golesVisitante: null }} equipos={equipos} />)
    expect(within(screen.getByRole('article')).getByText('Pendiente')).toBeInTheDocument()
  })

  it('CA-4 muestra el identificador si no encuentra el equipo', () => {
    render(<TarjetaPartido partido={{ ...partido, local: 'desconocido' }} equipos={equipos} />)
    expect(screen.getByText('desconocido')).toBeInTheDocument()
  })
})
