import { expect, test } from '@playwright/test'

test('HU-1 muestra los resultados de los partidos en tarjetas', async ({ page }) => {
  await page.goto('/')

  const tarjetas = page.getByRole('region', { name: 'Partidos' }).getByRole('article')
  await expect(page.getByRole('list', { name: 'Equipos' }).getByRole('listitem')).toHaveCount(8)
  await expect(tarjetas).toHaveCount(12)
  await expect(tarjetas.first()).toContainText('Fecha 1')
  await expect(tarjetas.first()).toContainText('Camba Cuá FC')
  await expect(tarjetas.first()).toContainText('River Plate')
  await expect(tarjetas.first()).toContainText('2 - 1')
  await expect(tarjetas.first().locator('strong')).toContainText('Camba Cuá FC — Ganador')
  await expect(tarjetas.nth(1)).toContainText('Empate')
  await expect(tarjetas.nth(8)).toContainText('Pendiente')
})
