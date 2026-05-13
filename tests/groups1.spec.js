import { test, expect, firefox } from '@playwright/test';

let browser;
let page;

test.describe('group', () => {
          test.beforeAll(async () => {
                    browser = await firefox.launch({ headless: true });
                    page = await browser.newPage();
                    console.log('before all executed');
          });

          test.beforeEach(async () => {
                    await page.goto('https://www.demoblaze.com/');
                    console.log('before each executed');
          });

          test.describe('group2', () => {
                    test.beforeEach(async () => {
                              await page.locator('#login2').click();
                              await page.locator('#loginusername').fill('sudheer kumar puli');
                              await page.locator('#loginpassword').fill('1234@Sudheer');
                              await page.locator("//button[text()='Log in']").click();
                    });

                    test('Add product to cart', async () => {
                              await page.locator("//a[text()='Samsung galaxy s6']").click();
                              page.on('dialog', async (dialog) => {
                                        await dialog.accept();
                              });
                              await page.locator("//a[text()='Add to cart']").click();
                              await page.waitForTimeout(5000);

                              // Add an assertion to verify cart action or navigation if desired.
                              expect(await page.title()).toContain('STORE');
                    });
          });

          test.afterAll(async () => {
                    await browser.close();
          });
});
