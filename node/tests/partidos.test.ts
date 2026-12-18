import request from 'supertest'
import { afterEach, describe, expect, it } from 'vitest'
import { app, fixture } from '../src/app.js'

const original = structuredClone(fixture)

afterEach(() => {
  fixture.splice(0, fixture.length, ...structuredClone(original))
})

describe('partidos', () => {
  it('CA-1 carga un resultado pendiente', async () => {
    const res = await request(app).post('/partidos').send({ id: 9, golesLocal: 0, golesVisitante: 2 })
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ ...original[8], golesLocal: 0, golesVisitante: 2 })
    expect(fixture[8]).toEqual(res.body)
  })

  it('CA-2 rechaza resultados inválidos y partidos inexistentes o resueltos', async () => {
    const respuestas = await Promise.all([
      request(app).post('/partidos').set('Content-Type', 'application/json').send('{'),
      request(app).post('/partidos').send({ id: 9, golesLocal: 1 }),
      request(app).post('/partidos').send({ id: 9, golesLocal: 1, golesVisitante: 0, extra: true }),
      request(app).post('/partidos').send({ id: '9', golesLocal: 1, golesVisitante: 0 }),
      request(app).post('/partidos').send({ id: 9, golesLocal: '1', golesVisitante: 0 }),
      request(app).post('/partidos').send({ id: 0, golesLocal: 1, golesVisitante: 0 }),
      request(app).post('/partidos').send({ id: 1.5, golesLocal: 1, golesVisitante: 0 }),
      request(app).post('/partidos').send({ id: 9007199254740992, golesLocal: 1, golesVisitante: 0 }),
      request(app).post('/partidos').send({ id: 9, golesLocal: -1, golesVisitante: 0 }),
      request(app).post('/partidos').send({ id: 9, golesLocal: 1, golesVisitante: 0.5 }),
      request(app).post('/partidos').send({ id: 9, golesLocal: 9007199254740992, golesVisitante: 0 }),
      request(app).post('/partidos').set('Content-Type', 'application/json').send('{"id":9,"golesLocal":1e400,"golesVisitante":0}'),
      request(app).post('/partidos').send({ id: 1, golesLocal: 2, golesVisitante: 1 }),
      request(app).post('/partidos').send({ id: 999, golesLocal: 1, golesVisitante: 0 }),
    ])
    expect(respuestas.map(res => res.status)).toEqual([400, 400, 400, 400, 400, 400, 400, 400, 400, 400, 400, 400, 400, 404])
    expect(respuestas.map(res => res.body)).toEqual(Array(14).fill(expect.objectContaining({ error: expect.any(String) })))
    expect(fixture).toEqual(original)
    const grande = await request(app).post('/partidos').send({ id: 9, golesLocal: 1, golesVisitante: 0, extra: 'a'.repeat(110000) })
    expect(grande.status).toBe(400)
    expect(grande.body).toEqual({ error: expect.any(String) })
    expect(fixture).toEqual(original)
    const charset = await request(app).post('/partidos').set('Content-Type', 'application/json; charset=iso-8859-1').send('{}')
    const codificacion = await request(app).post('/partidos').set('Content-Encoding', 'unsupported').send({ id: 9 })
    const comprimido = await request(app).post('/partidos').set('Content-Type', 'application/json').set('Content-Encoding', 'gzip').send('{}')
    expect([charset.status, codificacion.status, comprimido.status]).toEqual([400, 400, 400])
    expect([charset.body, codificacion.body, comprimido.body]).toEqual(Array(3).fill(expect.objectContaining({ error: expect.any(String) })))
    expect(fixture).toEqual(original)
  })

  it('CA-3 consulta partidos de local y visitante ordenados, incluidos pendientes', async () => {
    fixture.reverse()
    const res = await request(app).get('/equipos/camba-cua/partidos')
    expect(res.status).toBe(200)
    expect(res.body).toEqual([original[0], original[5], original[8]])
    fixture.splice(0, fixture.length)
    const vacio = await request(app).get('/equipos/camba-cua/partidos')
    expect(vacio.status).toBe(200)
    expect(vacio.body).toEqual([])
    fixture.push(original[8], { ...original[8], id: 13 })
    fixture.reverse()
    const empate = await request(app).get('/equipos/camba-cua/partidos')
    expect(empate.body).toEqual([original[8], { ...original[8], id: 13 }])
  })

  it('CA-4 valida el identificador y la existencia del equipo', async () => {
    const invalido = await request(app).get('/equipos/Equipo--1/partidos')
    const inexistente = await request(app).get('/equipos/equipo-999/partidos')
    expect(invalido.status).toBe(400)
    expect(inexistente.status).toBe(404)
    expect(invalido.body).toEqual({ error: expect.any(String) })
    expect(inexistente.body).toEqual({ error: expect.any(String) })
    const escapeInvalido = await request(app).get('/equipos/%ZZ/partidos')
    expect(escapeInvalido.status).toBe(400)
    expect(escapeInvalido.body).toEqual({ error: expect.any(String) })
  })
})
