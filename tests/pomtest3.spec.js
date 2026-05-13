import{test,expect} from'@playwright/test';
import{Automation} from'../pages/Automation';
test('automation',async({page})=>{
          const auto=new Automation(page);
          await auto.gotoAutomation();
          await auto.fillform('sudheer','hii123','noida','sudheer');
          await page.waitForTimeout(5000);
})