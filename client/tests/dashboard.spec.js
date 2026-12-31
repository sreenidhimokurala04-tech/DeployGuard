
import { test, expect } from '@playwright/test'

test.describe('DeployGuard Dashboard', () => {

  test('should load the dashboard', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByRole('heading', { name: 'Deployment Dashboard' })
    ).toBeVisible()
  })

  test('should display dashboard statistics', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByRole('heading', { name: 'Total Deployments' })
    ).toBeVisible()

    await expect(
      page.getByRole('heading', { name: 'Successful' })
    ).toBeVisible()

    await expect(
      page.getByRole('heading', { name: 'Failed' })
    ).toBeVisible()

    await expect(
      page.getByRole('heading', { name: 'Pending' })
    ).toBeVisible()
  })

  test('should search for Payment Service', async ({ page }) => {
    await page.goto('/')

    await page.getByPlaceholder('Search by project name...').fill('Payment')

    await expect(
      page.getByRole('heading', { name: 'Payment Service' }).first()
    ).toBeVisible()
  })

  test('should filter deployments by environment', async ({ page }) => {
    await page.goto('/')

    await page.locator('select').nth(0).selectOption('Testing')

    await expect(
      page.getByText('No matching deployments found.')
    ).toBeVisible()
  })

  test('should filter deployments by status', async ({ page }) => {
    await page.goto('/')

    await page.locator('select').nth(1).selectOption('Successful')

    await expect(
      page.getByRole('heading', { name: 'Payment Service' }).first()
    ).toBeVisible()
  })

  test('should update readiness score when a checkbox is clicked', async ({ page }) => {
    await page.goto('/')

    await page.getByLabel('Environment configured').check()

    await expect(
      page.getByText('Readiness Score: 20/100')
    ).toBeVisible()
  })

  test('should display deployment analytics', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByRole('heading', { name: 'Deployment Analytics' })
    ).toBeVisible()

    await expect(page.getByText(/Success Rate:/)).toBeVisible()
  })

  test('should display deployment history', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByRole('heading', { name: 'Deployment History' })
    ).toBeVisible()
  })

})
