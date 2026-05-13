import{test,expect,chromium} from '@playwright/test';
let browser;
let page;
test.describe('group',()=>{
          test.beforeAll(async()=>{
                    browser=await chromium.launch({headless:false});
                    page=await browser.newPage();
                    console.log('before all executed');
          })
          test.beforeAll(async()=>{
                    await page.goto('https://www.demoblaze.com/');
                    console.log('before each executed');
          })
          test('login',async()=>{
                    await page.click('#login2');
                    await page.fill('#loginusername','sudheer kumar puli');
                    await page.fill('#loginpassword','1234@Sudheer');
                    await page.click("//button[text()='Log in']");
          })
          test.describe('test2',()=>{

          })
          test('Add product to cart',async()=>{
                    await page.click("//a[text()='Samsung galaxy s6']");
                    await page.click("//a[text()='Add to cart']");
                    page.on('dialog',async(dialog)=>{
                              await dialog.accept();
                    })

          })


})