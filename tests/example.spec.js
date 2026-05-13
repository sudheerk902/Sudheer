// ❌ Problem in your code:
// - childFrames() is synchronous, no need for await
// - XPath is fine, but CSS is cleaner
// - safer to wait for the element before filling

import { test } from '@playwright/test';

test('fill input inside child frame', async ({ page }) => {
  await page.goto('https://ui.vision/demo/webtest/frames/');

  // Get frame_3
  const frame3 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3.html' });

  // Get child frames of frame_3
  const childFrames = frame3.childFrames();

  // Debug: log how many child frames exist
  console.log('Child frames count:', childFrames.length);

  // Target the second child frame
  const targetFrame = childFrames[1];

  // Wait for the input to be ready, then fill
  const input = targetFrame.locator("//textarea[@jsname='YPqjbf']");
  await input.waitFor();
  await input.fill('sudheer');

  await page.waitForTimeout(5000); // just to observe
});

