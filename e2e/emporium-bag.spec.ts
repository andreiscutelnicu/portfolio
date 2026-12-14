import { expect, test } from '@playwright/test'

test('a visitor can reserve a lot, keep it after a reload, and remove it', async ({ page }) => {
  await page.goto('/emporium/products/blood-oath')

  await page.getByRole('button', { name: 'Add to bag' }).filter({ visible: true }).first().click()
  const bag = page.getByRole('dialog', { name: 'Your bag' })
  await expect(bag).toBeVisible()
  await expect(bag.getByRole('link', { name: 'Blood Oath' })).toBeVisible()

  await bag.getByRole('button', { name: 'Close bag' }).click()
  await expect(bag).toBeHidden()
  await expect(page.getByRole('button', { name: 'Bag, 1 item' })).toBeVisible()

  await page.reload()
  await expect(page.getByRole('button', { name: 'Bag, 1 item' })).toBeVisible()

  await page.goto('/emporium/cart')
  await page.getByRole('button', { name: 'Remove Blood Oath' }).click()
  await expect(page.getByRole('button', { name: 'Bag, 0 items' })).toBeVisible()
})
