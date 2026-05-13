import{test,expect} from'@playwright/test';
test('reporter1',async({page})=>{
          await page.goto('https://testautomationpractice.blogspot.com/');
          await expect(page).toHaveTitle('Automation Testing Practice');
})