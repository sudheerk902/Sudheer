import{test,expect} from'@playwright/test';
test('right click',async({page})=>{
          await page.goto('https://swisnl.github.io/jQuery-contextMenu/3.x/demo.html');
          const button = await page.locator("//span[text()='right click me']");
          await button.click({button:'right'});
          await page.waitForTimeout(5000);
})