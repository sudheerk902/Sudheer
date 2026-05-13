import{test,expect} from'@playwright/test';
test('table',async({page})=>{
          await page.goto('https://testautomationpractice.blogspot.com/');
          const table = await page.locator("//table[@name='BookTable']");
          const columns=await table.locator('tbody tr th');
          console.log("Number of columns: " + await columns.count());
          const rows=await table.locator('tbody tr');
          console.log("Number of rows: " + await rows.count());
          for(let i=0;i<await rows.count();i++){
                    const row=rows.nth(i);
                    const tds=rows.locator('td');
                    for(let j=0;j<await tds.count()-1;j++){
                              console.log(await tds.nth(j).textContent());
                    }
          }

})