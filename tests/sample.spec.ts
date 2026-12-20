import { test, expect } from '@playwright/test';

test('Sample Test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example Domain/);
});