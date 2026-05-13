import{test,expeect} from'@playwright/test';
test('product',async({page})=>{
          await page.goto('https://www.demoblaze.com/');
          const links = await page.$$("//div[@class='col-lg-9']//div//h4/a");
          for(const link of links){
                    const textcontent=await link.textContent();
                    console.log("number of products:"+textcontent);
          }

})