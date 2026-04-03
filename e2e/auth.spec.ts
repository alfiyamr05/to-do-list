import { test, expect } from '@playwright/test'

const timestamp = Date.now()
const testEmail = `testuser_${timestamp}@example.com`
const testPassword = 'testpassword123'

test.describe('Authentication', () => {
  test('unauthenticated visit to / redirects to /login', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL(/\/login/)
  })

  test('sign up with new email lands on task list', async ({ page }) => {
    await page.goto('/signup')
    await page.fill('input[name="email"]', testEmail)
    await page.fill('input[name="password"]', testPassword)
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/')
    await expect(page.getByText('My Tasks')).toBeVisible()
  })

  test('sign in with existing credentials lands on task list', async ({ page }) => {
    await page.goto('/login')
    await page.fill('input[name="email"]', testEmail)
    await page.fill('input[name="password"]', testPassword)
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/')
    await expect(page.getByText('My Tasks')).toBeVisible()
  })

  test('sign out redirects to /login', async ({ page }) => {
    // sign in first
    await page.goto('/login')
    await page.fill('input[name="email"]', testEmail)
    await page.fill('input[name="password"]', testPassword)
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/')

    await page.click('button[type="submit"]') // sign out button
    await expect(page).toHaveURL(/\/login/)
  })
})
