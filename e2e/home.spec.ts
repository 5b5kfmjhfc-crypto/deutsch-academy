import { expect, test } from '@playwright/test'

test('application shell renders and survives reload', async ({ page }) => {
  const pageErrors: string[] = []
  page.on('pageerror', (error) => pageErrors.push(error.message))

  await page.goto('/')
  await expect(page.getByRole('heading', { name: /build your german/i })).toBeVisible()
  await expect(
    page.getByRole('navigation', { name: /primary navigation/i }).first(),
  ).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: /build your german/i })).toBeVisible()
  expect(pageErrors).toEqual([])
})
