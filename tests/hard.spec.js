import{test,expect} from'@playwright/test';
test('hard',async({page})=>{
          await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2F');
          //verify url
          await expect(page).toHaveURL('https://demo.nopcommerce.com/register?returnUrl=%2F');
          console.log('url is verified successfully');
          //verify title
          await expect(page).toHaveTitle('nopCommerce demo store. Register');
          console.log('title verified successfully');
          //element to be visible
          const logoElement = await page.locator('.header-logo');
          await expect(logoElement).toBeVisible();
          console.log('element is finded successfully');
          //element to be enabled or disabled
          const inputbox = await page.locator('#FirstName')
          await expect(inputbox).toBeEnabled();
          console.log('elemnt is enabled');
          //element to be checked()
          const radiobox = await page.locator('input#gender-male');
          await radiobox.click();
          await expect(radiobox).toBeChecked();
          console.log('radio button is checked');
          //element to have attribute
          const lastname = await page.locator('input#LastName');
          await expect(lastname).toHaveAttribute('name','LastName');
          console.log('attribute is verified successfully');
          //element to have text
          await expect(await page.locator('.page-title h1')).toHaveText('Register');
          //element to have value
          const emailbox = await page.locator('#FirstName');
          await emailbox.fill('sudheer');
          await expect(emailbox).toHaveValue('sudheer');
          console.log('email box have entered correct value');
          //to have count
          


})