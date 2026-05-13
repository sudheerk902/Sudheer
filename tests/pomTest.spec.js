import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test('test', async ({ page }) => {
          const login = new LoginPage(page);
          await login.gotoLoginPage();
          await page.waitForTimeout(5000);
          await login.login('sudheer kumar puli', '1234@Sudheer');
});
