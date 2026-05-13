import { test, expect } from '@playwright/test';

test('drop down', async ({ page }) => {
          await page.goto('https://testautomationpractice.blogspot.com/');
          const checkboxlocators = ['#sunday', '#tuesday'];

          for (const checkbox of checkboxlocators) {
                    await page.locator(checkbox).check();
                    if (await page.locator(checkbox).isChecked()) {
                              await page.locator(checkbox).uncheck();
                    }
          }

          await page.waitForTimeout(5000);
          await page.close();
});