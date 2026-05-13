import{test,expect} from'@playwright/test';
test('drop down',async({page})=>{
          await page.goto('https://testautomationpractice.blogspot.com/');
          const drag = await page.locator("//p[text()='Drag me to my target']");
          const drop = await page.locator('div#droppable');
          await page.waitForTimeout(5000);
          await drag.hover();
          await page.mouse.down();
          await drag.hover();
          await page.mouse.up();
          await page.waitForTimeout(5000);
})