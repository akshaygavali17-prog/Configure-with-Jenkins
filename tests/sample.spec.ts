import { test, expect } from '@playwright/test';

test('Sample Test', async ({ page }) => {

  console.log('Test execution started...');
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example Domain/);
});