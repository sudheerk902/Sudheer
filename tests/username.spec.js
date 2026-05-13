import { test, expect } from '@playwright/test';

test('menu navigation', async ({ page }) => {
          await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2F');

          // Step 1: Hover on "Computers"
          await page.locator("//a[text()='Computers']").hover();

          // Step 2: Click on sub-menu link (example: Desktops)
          await page.locator("//a[text()='Notebooks']").click();
          await page.locator("//input[@id='attribute-option-9']").check();
          await page.locator("//select[@id='products-orderby']").selectOption({Name:ZtoA});

          // Step 3: Wait for 5 seconds
          await page.waitForTimeout(5000);

          // Step 4: Close page
          await page.close();
});
