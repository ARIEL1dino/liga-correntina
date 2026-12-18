import express from 'express'
import type { ErrorRequestHandler } from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

const OK = 200
const ENTRADA_INVALIDA = 400
const NO_ENCONTRADO = 404
const ERROR_INTERNO = 500
const CAMPOS_RESULTADO = 3
const ERRORES_ENTRADA = [
  'charset.unsupported', 'encoding.unsupported', 'entity.parse.failed',
  'entity.too.large', 'request.size.invalid', 'request.aborted',
]
const ERRORES_COMPRESION = ['Z_DATA_ERROR', 'Z_BUF_ERROR', 'Z_NEED_DICT']

export const app = express()
app.use(express.json())

const errorParser: ErrorRequestHandler = (error: unknown, _req, res, next) => {
  if (typeof error !== 'object' || error === null) return next(error)
  if ('type' in error && typeof error.type === 'string' && ERRORES_ENTRADA.includes(error.type)) {
    return res.status(ENTRADA_INVALIDA).json({ error: 'Cuerpo de solicitud inválido' })
  }
  if ('code' in error && typeof error.code === 'string' && ERRORES_COMPRESION.includes(error.code)) {
    return res.status(ENTRADA_INVALIDA).json({ error: 'Compresión del cuerpo inválida' })
  }
  return next(error)
}
app.use(errorParser)

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture = [...partidos]

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

type Resultado = { id: number; golesLocal: number; golesVisitante: number }

function esResultado(valor: unknown): valor is Resultado {
  if (typeof valor !== 'object' || valor === null || Array.isArray(valor)) return false
  const datos = valor as Record<string, unknown>
  return Object.keys(datos).length === CAMPOS_RESULTADO &&
    Number.isSafeInteger(datos.id) && (datos.id as number) > 0 &&
    Number.isSafeInteger(datos.golesLocal) && (datos.golesLocal as number) >= 0 &&
    Number.isSafeInteger(datos.golesVisitante) && (datos.golesVisitante as number) >= 0
}

function guardarResultado(resultado: Resultado): number {
  const partido = fixture.find(item => item.id === resultado.id)
  if (!partido) return NO_ENCONTRADO
  if (partido.golesLocal !== null || partido.golesVisitante !== null) return ENTRADA_INVALIDA
  const indice = fixture.indexOf(partido)
  fixture[indice] = { ...partido, golesLocal: resultado.golesLocal, golesVisitante: resultado.golesVisitante }
  return OK
}

app.post('/partidos', (req, res) => {
  const resultado: unknown = req.body
  if (!esResultado(resultado)) return res.status(ENTRADA_INVALIDA).json({ error: 'Resultado inválido' })
  const estado = guardarResultado(resultado)
  if (estado === NO_ENCONTRADO) return res.status(NO_ENCONTRADO).json({ error: 'Partido inexistente' })
  if (estado === ENTRADA_INVALIDA) return res.status(ENTRADA_INVALIDA).json({ error: 'El partido ya tiene resultado' })
  return res.status(OK).json(fixture.find(item => item.id === resultado.id))
})

function buscarPartidos(id: string) {
  return fixture.filter(partido => partido.local === id || partido.visitante === id)
    .sort((a, b) => a.fecha - b.fecha || a.id - b.id)
}

app.get('/equipos/:id/partidos', (req, res) => {
  const { id } = req.params
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) return res.status(ENTRADA_INVALIDA).json({ error: 'Identificador de equipo inválido' })
  if (!equipos.some(equipo => equipo.id === id)) return res.status(NO_ENCONTRADO).json({ error: 'Equipo inexistente' })
  return res.status(OK).json(buscarPartidos(id))
})

const errorJson: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  if (error instanceof URIError) {
    res.status(ENTRADA_INVALIDA).json({ error: 'Identificador de equipo inválido' })
    return
  }
  res.status(ERROR_INTERNO).json({ error: 'Error al procesar la solicitud' })
}
app.use(errorJson)
