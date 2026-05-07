import { test, expect } from '@playwright/test';

test.describe('Date Check Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/index.html');
    await page.waitForTimeout(1000);
  });

  test('Reject year special chars', async ({ page }) => {
    const dayInput = page.getByLabel('Day');
    const monthInput = page.getByLabel('Month');
    const yearInput = page.getByLabel('Year');
    const checkBtn = page.getByRole('button', { name: 'Check Date' });
    const resultDiv = page.locator('#result');

    await dayInput.fill('15');
    await expect(dayInput).toHaveValue('');

    await monthInput.fill('06');
    await expect(monthInput).toHaveValue('06');

    await yearInput.fill('20@0');
    await expect(yearInput).toHaveValue('20@0');

    await checkBtn.click();

    await expect(resultDiv).toContainText('not correct');
    await expect(resultDiv).toHaveClass(/not-correct/);
  });
});
