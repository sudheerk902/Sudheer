import { test, expect } from '@playwright/test';

test('shot', async ({ page }) => {
          await page.goto('https://www.demoblaze.com/');

          // Correct syntax: screenshot options must be inside { }
          await page.screenshot({ path: 'screenshots/sudheer.png' });

          await page.close();
});

