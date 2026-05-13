import{test,expect} from'@playwright/test';
test('downs',async({page})=>{
          await page.goto('https://testautomationpractice.blogspot.com/');
          //await page.locator("select#country").selectOption({label:'Canada'});
          //await page.locator("select#country").selectOption('India');
          //await page.locator("select#country").selectOption({index:1});
          await page.locator("select#country").selectOption({value:'uk'});
          const options = await page.$$('#country option');
          for(const option of options){
                    console.log(await option.textContent());
          }
          await page.waitForTimeout(5000);

})