import{test,expect} from'@playwright/test';
test.skip('links',async({page})=>{
          await page.goto('https://testautomationpractice.blogspot.com/');
          await page.locator('.dropbtn').hover();
          await page.locator("//a[text()='Mobiles']").click();
          await page.waitForTimeout(5000);
})
test.skip('links1',async({page})=>{
          await page.goto('https://testautomationpractice.blogspot.com/');
          await page.locator('#field1').click();
          await page.keyboard.press('Control+A');
          await page.keyboard.press('Control+C');
          await page.keyboard.press('Tab');
          await page.keyboard.press('Control+V');
          await page.waitForTimeout(5000);
})

test('links2', async ({ page }) => {
          await page.goto('https://testautomationpractice.blogspot.com/');
          await page.locator('#name').click();


          await page.locator('#name').fill('sudheer');          // Click separately

          await page.keyboard.press('Control+A'); // Select all
          await page.keyboard.press('Control+C'); // Copy
          await page.keyboard.press('Tab');       // Move to next field
          await page.keyboard.press('Control+V'); // Paste
          await page.locator('#Wikipedia1_wikipedia-search-input').click();
          await page.locator('#Wikipedia1_wikipedia-search-input').fill('sudheer');
          await page

          await page.waitForTimeout(5000);
});