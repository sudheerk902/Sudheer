import{test,expect} from'@playwright/test';
import{File} from'../pages/File';
test('good',async({page})=>{
          const f=new File(page);
          await f.goto();
          await f.loginpage('sudheer kumar puli','1234@Sudheer');
          await page.waitForTimeout(5000);
          await f.product();
          await page.waitForTimeout(5000);

})