import{test,expect} from'@playwright/test';
import { FlipkartPage } from '../pages/FlipkartPage';

test('Flipkart sign-up flow', async ({ page }) => {
          const flipkart = new FlipkartPage(page);
          await flipkart.launch();
          await flipkart.openSignUpPage();
          await flipkart.enterMobileNumber('9876543210');
});
