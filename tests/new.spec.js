import { test, expect } from '@playwright/test';
test('hii', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  page.on('dialog', async (dialog) => {
    await expect(dialog.type()).toContain('Simple Alert');
    await dialog.accept();
  })
  await page.locator('#alertBtn').click();
  await page.waitForTimeout(5000);
})