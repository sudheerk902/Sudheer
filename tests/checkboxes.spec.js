import{test,expect} from '@playwright/test';
test('checkboxes',async({page})=>{
          await page.goto('https://testautomationpractice.blogspot.com/');
          const checkboxLocators = ['input#sunday', 'input#saturday'];
          for(const locator of checkboxLocators){
                    await page.locator(locator).check();
          }
          await page.waitForTimeout(5000);
          for(const locator of checkboxLocators){
                    if(await page.locator(locator).isChecked()){
                              await page.locator(locator).uncheck();
                    }
          }
          await page.waitForTimeout(5000);
          await page.close();
})