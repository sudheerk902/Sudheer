import{test,expect} from '@playwright/test';
test('dialog',async({page})=>{
          await page.goto('https://testautomationpractice.blogspot.com/');
          //enabling dialog handler
          page.on('dialog',async dialog=>{
                    await expect(dialog.type()).toContain('alert');
                    await expect(dialog.message()).toContain('I am an alert box!');
                    await dialog.accept();
          });
          await page.click('#alertBtn');
          await page.waitForTimeout(5000);

});