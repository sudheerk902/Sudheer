import { test, expect } from '@playwright/test';
test('ti', async ({ page }) => {
          await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2F');
          await page.waitForTimeout(5000);
})