import { test, expect } from '@playwright/test';

test('TC001 - Verify successful login', async ({ page }) => {

  await page.goto('http://127.0.0.1:5500/Playwright-prac-CICD/app/login.html');

  await page.locator('#username').fill('admin');

  await page.locator('#password').fill('admin123');

  await page.locator('#loginBtn').click();

  await expect(page).toHaveURL(/dashboard\.html/);

  await expect(page.locator('#welcome')).toHaveText('Welcome to Dashboard');

});