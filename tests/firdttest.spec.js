import { test, expect } from '@playwright/test';

test('first test', async ({ page }) => {

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  await page.locator('css=[name="username"]').fill("Admin");
  await page.locator('css=[name="password"]').fill("admin123");
  await page.locator('css=[type="submit"]').click();
});