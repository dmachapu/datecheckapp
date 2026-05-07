import { test, expect } from '@playwright/test';

test.describe('Date Check Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/index.html');
    await page.waitForTimeout(1000);
  });

  test('Month extra digits', async ({ page }) => {
    const dayInput = page.getByLabel('Day');
    const monthInput = page.getByLabel('Month');
    const yearInput = page.getByLabel('Year');
    const checkBtn = page.getByRole('button', { name: 'Check Date' });
    const resultDiv = page.locator('#result');

    await dayInput.fill('15');
    await expect(dayInput).toHaveValue('15');

    await monthInput.fill('067');
    await expect(monthInput).toHaveValue('067');

    await yearInput.fill('2020');
    await expect(yearInput).toHaveValue('2020');

    await checkBtn.click();

    await expect(resultDiv).toContainText('correct');
    await expect(resultDiv).toHaveClass(/correct/);
  });
});
