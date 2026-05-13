import{test,expect} from'@playwright/test';
test('datepickers1',async({page})=>{
          await page.goto('https://testautomationpractice.blogspot.com/');
          const year="2025"
          const month="November"
          const date="20"
          await page.locator('#datepicker').click();
          while(true){
                    const currentyear = await page.locator('.ui-datepicker-year').textContent();
                    const currentmonth = await page.locator('.ui-datepicker-month').textContent();
                    if(currentyear===year && currentmonth===month){
                              break;
                    }
                    await page.locator("//span[text()='Prev']").click();
          }
          const dates = await page.$$("//a[@class='ui-state-default']");
          for(const dt of dates){
                    if(await dt.textContent()===date){
                              await dt.click();
                              break;
                    }
          }
          await page.waitForTimeout(5000);

})