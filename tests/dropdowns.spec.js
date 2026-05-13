import{test,expect} from'@playwright/test';
test('dropdowns',async({page})=>{
          await page.goto('https://testautomationpractice.blogspot.com/');
          //await page.locator('select#country').selectOption({label:'India'});
         // await page.locator('select#country').selectOption('Australia');
          await page.locator('select#country').selectOption({index:1});
          await page.waitForTimeout(5000);
})