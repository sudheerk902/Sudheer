import{test,expect} from'@playwright/test';
test('links',async({page})=>{
          await page.goto('https://www.demoblaze.com/');
          const products = await page.$$("//div[@class='col-lg-4 col-md-6 mb-4']//div//h4/a");
          for(const product of products){
                    const productName=await product.textContent();
                    console.log(productName);
          }
})