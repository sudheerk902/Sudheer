import { test, expect } from '@playwright/test';

test('multiple files upload', async ({ page }) => {
          await page.goto('https://testautomationpractice.blogspot.com/');

          await page.type("//button[text()='Upload Multiple Files']").setInputFiles(['tests / uploadfiles / file1.spec.js', 'tests/uploadfiles/file2.spec.js']);

          await page.waitForTimeout(10000);
});
