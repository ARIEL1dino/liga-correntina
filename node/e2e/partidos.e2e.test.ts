import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

let server: Server
let url: string

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

afterAll(() => {
  server.close()
})

describe('E2E: resultados y partidos', () => {
  it('HU-1 carga un resultado y lo consulta para el equipo', async () => {
    const carga = await fetch(`${url}/partidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 9, golesLocal: 2, golesVisitante: 1 }),
    })
    const partido = await carga.json()
    const consulta = await fetch(`${url}/equipos/camba-cua/partidos`)

    expect(carga.status).toBe(200)
    expect(partido).toMatchObject({ id: 9, local: 'camba-cua', golesLocal: 2, golesVisitante: 1 })
    expect(consulta.status).toBe(200)
    expect(await consulta.json()).toContainEqual(partido)
  })
})
