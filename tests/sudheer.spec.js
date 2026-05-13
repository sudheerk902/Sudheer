import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://ui.vision/demo/webtest/frames/');
  const allframes=await page.frames();
  console.log(await allframes.length);
  const frame1 = await page.frame({ url:'https://ui.vision/demo/webtest/frames/frame_1.html'});
  await frame1.locator("input[name='mytext1']").fill('kishore');
  await page.waitForTimeout(5000);
});
