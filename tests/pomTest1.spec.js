
          import { test, expect } from '@playwright/test';
          import { Cart } from '../pages1/Cart.js';   // fixed path

          test('test1', async ({ page }) => {
                    const f = new Cart(page);
                    await f.goto();
                    await f.login('sudheer kumar puli','1234@Sudheer');
          });
