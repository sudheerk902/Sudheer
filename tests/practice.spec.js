import{test,expect} from '@playwright/test';
test('practice',async({page})=>{
          await page.goto('https://www.demoblaze.com/');
          await page.locator('a#login2').click();
          await page.locator('input#loginusername').fill('sudheer kumar puli');
          await page.locator('input#loginpassword').fill('1234@Sudheer');
          await page.getByRole('button', { name: 'Log in' }).click();
          await page.getByRole('link', { name:'Log out'}).click();
          await page.waitForTimeout(5000);
          await page.getByRole('link',{name:'Home'}).click();
          await page.getByRole('link', { name:'Samsung galaxy s7'}).click();
          await page.waitForTimeout(5000);
          await page.getByRole('link', { name:'Add to cart'}).click();
          await page.waitForTimeout(5000);


})