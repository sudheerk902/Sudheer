import{test,expect} from'@playwright/test'
test.skip('frames',async({page})=>{
          await page.goto('https://ui.vision/demo/webtest/frames/');
          const frame1 = await page.frame({ url:'https://ui.vision/demo/webtest/frames/frame_1.html'});
          await frame1.fill("[name='mytext1']",'sudheer');
          await page.waitForTimeout(5000);
})
test.skip('frames2',async({page})=>{
          await page.goto('https://ui.vision/demo/webtest/frames/');
          const frame2 = await page.frame({ url:'https://ui.vision/demo/webtest/frames/frame_2.html'});
          await frame2.fill("[name='mytext2']",'kumar');
          await page.waitForTimeout(5000);
})
test('frames3',async({page})=>{
          await page.goto('https://ui.vision/demo/webtest/frames/');
          const frame3 = await page.frame({ url:'https://ui.vision/demo/webtest/frames/frame_4.html'});
          await frame3.fill("[name='mytext4']",'yadav');
          await page.waitForTimeout(5000);
})