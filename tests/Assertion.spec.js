import { test, expect } from '@playwright/test';
test('assertion', async ({ page }) => {
          await page.goto('https://www.demoblaze.com/');
          await page.waitForSelector("//div[contains(@class,'card')]//h4/a", { timeout: 10000 });
          const products = await page.$$("//div[contains(@class,'card')]//h4/a");
          for(const product of products){
                  const productname=await product.textContent();
                    console.log(productname);

          }
})
          
