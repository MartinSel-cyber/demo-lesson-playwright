import { Page } from '@playwright/test'

export async function existingOrderMock(page: Page): Promise<void> {
  const order = {
    status: 'OPEN',
    courierId: null,
    customerName: 'Martin',
    customerPhone: '5532488',
    comment: 'HEII',
    id: 2393123,
  }

  await page.route('**/orders/*', async (route): Promise<void> => {
    await route.fulfill({
      body: JSON.stringify(order),
    })
  })
}

export async function nonExistingOrderMock(page: Page): Promise<void> {
  await page.route('**/orders/*', async (route): Promise<void> => {
    await route.fulfill({})
  })
}

export async function serverErrorOrderMock(page: Page): Promise<void> {
  await page.route('**/orders/*', async (route): Promise<void> => {
    await route.fulfill({
      status: 500,
    })
  })
}