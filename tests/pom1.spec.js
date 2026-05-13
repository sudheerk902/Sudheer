import{test,expect} from'@playwright/test';
import{Automation1} from'../pages/Automation1';
test('test1',async({page})=>{
          const auto1=new Automation1(page);
          await auto1.goto();
          await auto1.username('sudheer');
          await auto1.box();
          await auto1.box2();
          await page.waitForTimeout(5000);
})