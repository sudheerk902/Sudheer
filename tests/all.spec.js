import { test, expect } from '@playwright/test';

test('all', async ({ page }) => {
          await page.goto('https://testautomationpractice.blogspot.com/');

          // Attach listener before triggering the prompt
          page.on('dialog', async dialog => {
                    await page.waitForTimeout(5000); // optional pause
                    console.log('Dialog type:', dialog.type());
                    console.log('Dialog message:', dialog.message());

                    // Assertions
                    (dialog.type());
                    (dialog.message()).toBe('Harry Potter');

                    // Accept with input text
                    await dialog.accept('sudheer');
          });

          await page.locator('#promptBtn').click();
});

