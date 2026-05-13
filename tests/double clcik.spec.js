import{test,expect} from'@playwright/test';
test('double click',async({page})=>{
          await page.goto('https://testautomationpractice.blogspot.com/');
          const button = await page.locator('button.dropbtn');
          const button1 = await page.locator("//a[text()='Mobiles']");
          await button.hover();
          await button1.hover();
          await page.waitForTimeout(5000);

})