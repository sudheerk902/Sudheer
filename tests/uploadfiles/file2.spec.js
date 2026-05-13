import{test,expect} from'@playwright/test';
test('multiple files',async({page})=>{
          await page.goto('https://testautomationpractice.blogspot.com/');
          await page.type("//button[text()='Upload Multiple Files']").setInputFiles([''])
})