import { test, expect } from '@playwright/test';

test.describe('Date Check Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/index.html');
    await page.waitForTimeout(1000);
  });

  test('Styling invalid date', async ({ page }) => {
    const dayInput = page.getByLabel('Day');
    const monthInput = page.getByLabel('Month');
    const yearInput = page.getByLabel('Year');
    const checkBtn = page.getByRole('button', { name: 'Check Date' });
    const resultDiv = page.locator('#result');

    await dayInput.fill('31');
    await expect(dayInput).toHaveValue('31');

    await monthInput.fill('02');
    await expect(monthInput).toHaveValue('02');

    await yearInput.fill('2020');
    await expect(yearInput).toHaveValue('2020');

    await checkBtn.click();

    await expect(resultDiv).toContainText('not correct');
    await expect(resultDiv).toHaveClass(/not-correct/);
  });
});
