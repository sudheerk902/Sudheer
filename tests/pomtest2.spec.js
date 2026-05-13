import{test,expect} from'@playwright/test';
import{Log} from '../pages/Log';
test('login',async({page})=>{
          const log=new Log(page);
          await log.gotoLog();
          await log.login('sudheer', 'sudheer@example.com');
          await page.waitForTimeout(5000);
}) 