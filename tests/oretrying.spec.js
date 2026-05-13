import{test,expect} from'@playwright/test';
test('retrying',async({page})=>{
          await page.goto('https://ui.vision/demo/webtest/frames/');
          const frame3=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'});
          const childFrames=await frame3.childFrames();
          const checkbox = await childFrames[0].locator("div[role='checkbox']");
          const all=await checkbox.all();
          for(const box of all){
                    await box.click();
          }
          await page.waitForTimeout(3000);
          await childFrames[0].locator("//span[text()='Choose']").click();
          await childFrames[0].locator("//span[text()='Yes']").click();
          await page.waitForTimeout(3000);

})