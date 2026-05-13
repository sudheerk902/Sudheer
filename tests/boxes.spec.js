import { test, expect } from '@playwright/test';
test('checkboxes', async ({ page }) => {
          await page.locator('select#country').selectOption({ label:Canada});
          await page.waitForTimeout(5000);
          await page.close();
})