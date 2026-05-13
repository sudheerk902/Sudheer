import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
          await page.goto('https://www.amazon.in/');
          await page.getByRole('link', { name: 'Sell', exact: true }).click();
          await page.getByRole('link', { name: 'MX Player' }).click();
          await page.goto('https://www.amazon.in/minitv?ref_=nav_avod_desktop_topnav');
});