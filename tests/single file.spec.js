import { test, expect } from '@playwright/test';
test('single', async ({ page }) => {
          await page.goto('https://testautomationpractice.blogspot.com/');
          const table = await page.locator('#productTable');
          const colums = await table.locator('thead tr th');
          console.log(await colums.count());
          const rows = await table.locator('tbody tr');
          console.log(await rows.count());
          await selectProduct(rows, page, 'Smartphone')
          await selectProduct(rows, page, 'Laptop')
})
async function selectProduct(rows, page, name) {

          const machedRow = rows.filter({
                    has: page.locator('td'),
                    hasText: name

          })
          await machedRow.locator('input').check();
          await page.waitForTimeout(5000);
}
