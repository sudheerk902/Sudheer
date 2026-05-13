import{test,expect} from'@playwright/test';
test('hii',async({page})=>{
          await page.goto('https://testautomationpractice.blogspot.com/');
          const table = await page.locator('#taskTable');
          const rows=await table.locator('tbody tr');
          console.log(await rows.count());
          const colums=await table.locator('thead tr th');
          console.log(await colums.count());
          const secondcolums=await table.locator('tbody tr td:nth-child(2)');
          console.log(await secondcolums.count());
          for(let i=0;i<await rows.count();i++){
                    const row=await rows.nth(i);
                    const tds=await row.locator('td');
          for(let j=0;j<await tds.count();j++){
                    console.log(await tds.nth(j).textContent());
          }
          }

})