import { test, expect } from '@playwright/test';

test('print all pages table data', async ({ page }) => {
          await page.goto('https://testautomationpractice.blogspot.com/');

          const table = page.locator('#productTable');

          // Get all pagination links
          const paginationLinks = page.locator('//ul[@class="pagination"]//li/a');
          const pageCount = await paginationLinks.count();
          console.log('Total pages:', pageCount);

          // Loop through each page
          for (let p = 0; p < pageCount; p++) {
                    // Click pagination link
                    await paginationLinks.nth(p).click();

                    // Wait for table to update
                    await page.waitForTimeout(500);

                    // Get all rows (skip header row)
                    const rows = table.locator('tr');
                    const rowCount = await rows.count();

                    console.log(`--- Page ${p + 1} ---`);
                    for (let i = 1; i < rowCount; i++) {
                              const row = rows.nth(i);
                              const cells = row.locator('td');
                              const cellCount = await cells.count();

                              let rowData = [];
                              for (let j = 0; j < cellCount; j++) {
                                        rowData.push(await cells.nth(j).textContent());
                              }
                              console.log(rowData.join(' | '));
                    }
          }
});
