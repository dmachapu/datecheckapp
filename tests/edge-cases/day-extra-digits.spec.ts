import { test, expect } from '@playwright/test';

test.describe('Date Check Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/index.html');
    await page.waitForTimeout(1000);
  });

  test('Day extra digits', async ({ page }) => {
    const dayInput = page.getByLabel('Day');
    const monthInput = page.getByLabel('Month');
    const yearInput = page.getByLabel('Year');
    const checkBtn = page.getByRole('button', { name: 'Check Date' });
    const resultDiv = page.locator('#result');

    await dayInput.fill('159');
    await expect(dayInput).toHaveValue('159');

    await monthInput.fill('06');
    await expect(monthInput).toHaveValue('06');

    await yearInput.fill('2020');
    await expect(yearInput).toHaveValue('2020');

    await checkBtn.click();

    await expect(resultDiv).toContainText('correct');
    await expect(resultDiv).toHaveClass(/correct/);
  });
});
