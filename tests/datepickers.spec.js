import { test, expect } from '@playwright/test';

test('datepickers', async ({ page }) => {
          await page.goto('https://testautomationpractice.blogspot.com/');

          const year = "2024";
          const month = "March"; // Capitalized to match UI
          const date = "20";

          await page.locator('#datepicker').click();

          // Loop until desired year and month are found
          while (true) {
                    const currentYear = await page.locator('.ui-datepicker-year').textContent();
                    const currentMonth = await page.locator('.ui-datepicker-month').textContent();

                    if (currentYear === year && currentMonth === month) {
                              break;
                    }

                    // Navigate backwards (Prev) until we reach target
                    await page.locator("//span[text()='Prev']").click(); // shorter wait
          }

          // Once correct month/year is displayed, select the date
          const dates = await page.$$("//a[@class='ui-state-default']");
          for (const dt of dates) {
                    if (await dt.textContent() === date) {
                              await dt.click();
                              break;
                    }
          }

});