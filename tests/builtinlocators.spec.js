import{test,expect} from'@playwright/test'
test('locators',async({page})=>{
          await page.goto('https://testautomationpractice.blogspot.com/');
          //await page.locator('#multipleFilesInput').setInputFiles(['tests\\uploadfiles\\file1.spec.js','tests\\uploadfiles\\file2.spec.js']);
          //await page.waitForTimeout(5000);
          //await page.locator('#draggable').dragTo(page.locator('#droppable'));
          //await page.waitForTimeout(5000);
          const table=await page.locator('#productTable');
          const rows=await table.locator('tbody tr');
          console.log(await rows.count());
          const cells=await table.locator('thead tr th');
          //console.log(await cells.count());
          const secondcells = await table.locator("//table[@id='productTable']//tr[1]");
          console.log(await secondcells.count());
          for(let i=0;i<await secondcells.count();i++){
                    console.log(await secondcells.nth(i).textContent());
          }


})