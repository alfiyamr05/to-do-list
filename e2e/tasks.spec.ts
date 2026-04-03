import { test, expect } from '@playwright/test'

const timestamp = Date.now()
const testEmail = `tasks_${timestamp}@example.com`
const testPassword = 'testpassword123'

test.describe('Task management', () => {
  test.beforeEach(async ({ page }) => {
    // sign up and land on the task list
    await page.goto('/signup')
    await page.fill('input[name="email"]', testEmail)
    await page.fill('input[name="password"]', testPassword)
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/')
  })

  test('create a task — it appears in the list', async ({ page }) => {
    await page.fill('input[name="title"]', 'Buy groceries')
    await page.click('button[type="submit"]:has-text("Add")')
    await expect(page.getByText('Buy groceries')).toBeVisible()
  })

  test('toggle a task — checkbox state and strikethrough update', async ({ page }) => {
    await page.fill('input[name="title"]', 'Exercise')
    await page.click('button[type="submit"]:has-text("Add")')

    const taskText = page.getByText('Exercise')
    const checkbox = page.getByRole('checkbox').first()

    await expect(checkbox).not.toBeChecked()
    await checkbox.click()
    await expect(checkbox).toBeChecked()
    await expect(taskText).toHaveClass(/line-through/)
  })

  test('delete a task — row disappears', async ({ page }) => {
    await page.fill('input[name="title"]', 'Read a book')
    await page.click('button[type="submit"]:has-text("Add")')
    await expect(page.getByText('Read a book')).toBeVisible()

    const row = page.locator('li').filter({ hasText: 'Read a book' })
    await row.hover()
    await row.getByRole('button', { name: /delete task/i }).click()

    await expect(page.getByText('Read a book')).not.toBeVisible()
  })
})
