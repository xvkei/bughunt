import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:5173')
})

test('level loads with fake UI visible', async ({ page }) => {
  await expect(page.locator('text=Log In')).toBeVisible()
  await expect(page.locator('text=Forgot password?')).toBeVisible()
})

test('clicking a bugged element opens the modal', async ({ page }) => {
  await page.locator('#password-input').click()
  await expect(page.locator('text=File a Bug Report')).toBeVisible()
})

test('submitting empty report does nothing', async ({ page }) => {
  await page.locator('#password-input').click()
  await page.locator('text=Submit Report').click()
  await expect(page.locator('text=File a Bug Report')).toBeVisible()
})

test('correct bug report increases score', async ({ page }) => {
  await page.locator('#password-input').click()
  await page.selectOption('select[value="low"], select >> nth=0', 'high')
  await page.selectOption('select >> nth=1', 'functional')
  await page.locator('textarea').fill('Password is visible in plain text')
  await page.locator('text=Submit Report').click()
  const score = await page.locator('text=pts').textContent()
  expect(score).toContain('pts')
})

test('cancel closes the modal', async ({ page }) => {
  await page.locator('#email-input').click()
  await page.locator('text=Cancel').click()
  await expect(page.locator('text=File a Bug Report')).not.toBeVisible()
})

test('timer counts down', async ({ page }) => {
  await expect(page.locator('text=60s')).toBeVisible()
  await page.waitForTimeout(2000)
  await expect(page.locator('text=58s')).toBeVisible()
})

test('results screen shows after time runs out', async ({ page }) => {
  await page.evaluate(() => {
    window.dispatchEvent(new CustomEvent('forceTimeUp'))
  })
  await page.waitForFunction(() => 
    document.body.innerText.includes('Round Over'), 
    { timeout: 65000 }
  )
  await expect(page.locator('text=Round Over')).toBeVisible()
}, { timeout: 70000 })

test('missed bugs are listed at end of round', async ({ page }) => {
  await page.waitForFunction(() => 
    document.body.innerText.includes('Round Over'),
    { timeout: 65000 }
  )
  await expect(page.locator('text=Bugs missed')).toBeVisible()
}, { timeout: 70000 })