import{test,expect} from'@playwright/test';
test('amazon',async({page})=>{
          await page.goto('https://demo.nopcommerce.com/login?returnUrl=%2F');
          await page.getByRole('link', { name:'Log in'}).click();
          await page.getByAltText('nopCommerce demo store');
          await page.getByTitle("//h1[text()='Welcome, Please Sign In!']");
          await page.getByPlaceholder('Search store').click();


})