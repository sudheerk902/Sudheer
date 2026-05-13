import{test,expect} from'@playwright/test';
test('keyboard',async({page})=>{
          await page.goto('https://gotranscript.com/text-compare');
          await page.type('textarea.form-control',"hello world");
          await page.keyboard.press('Control+a');
          await page.keyboard.press('Control+c');
          await page.keyboard.down('Tab');
          await page.keyboard.up('Tab');
          await page.keyboard.press('Control+v');
          await page.waitForTimeout(5000);
          await page.close();
})