import { test, expect, chromium} from '@playwright/test';
let page;
let browser;
test.describe('demo blaze.com', () => {
          test.beforeAll(async () => {
                    browser = await chromium.launch({ headless: false });
                    const context = await browser.newContext();
                    page = await context.newPage();
                    console.log('before all is executed');
          })
})
test.beforeEach(async () => {
          await page.goto('https://testautomationpractice.blogspot.com/');
          console.log('before is executed');
})
test.describe('go to login',()=>{

})
test.beforeEach(async ()=>{
await page.locator('#login').click();
          await page.locator('#loginusername').fill('sudheer kumar puli');
          await page.locator('#loginpassword').fill('1234@Sudheer');
          await page.locator("//button[text()='Log in']").click();
})
test.describe('element',()=>{

})
test.afterAll(async ()=>{
          await page.locator("//a[text()='Samsung galaxy s6']").click();
          await page.locator("//a[text()='Add to cart']").click();
          page.on('dialog',async dialog=>{
                    await dialog.accept();
          })
})

