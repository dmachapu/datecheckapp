import { test, expect } from '@playwright/test';

test.describe('seed for date check app', () => {

test('verify form visibility', async ({ page }) => {
  // Navigate to your local file
    await page.goto('/index.html');
    //await page.goto('https://www.google.com');
    await page.waitForTimeout(5000);
  // These lines will stop having 'any' errors once Playwright is installed
    await expect(page.getByLabel('Day')).toBeVisible();
    await expect(page.getByLabel('Month')).toBeVisible();
    await expect(page.getByLabel('Year')).toBeVisible();
    });
 
});