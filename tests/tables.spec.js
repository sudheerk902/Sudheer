import { test, expect } from '@playwright/test';
test('table', async ({ page }) => {
          await page.goto('https://testautomationpractice.blogspot.com/');
          const tab = await page.locator("table[name='BookTable']");
          const colums = await tab.locator('tbody tr th');
          console.log(await colums.count());
          const rows = await tab.locator('tbody tr');
          console.log(await rows.count());
          for(let i=0;i<await rows.count();i++){
                    const row=rows.nth(i);
                    const tds=row.locator('td');
                    for(let j=0;j<await tds.count();j++){
                              console.log(await tds.nth(j).textContent());
                    }
          }
})