import { test, expect } from '@playwright/test';

test.describe('Date Check Form - Valid Dates & Invalid Days', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to the app
    await page.goto('/index.html');
    await page.waitForTimeout(1000);
  });

  // ============================================================================
  // SECTION 1: VALID DATES
  // ============================================================================

  test.describe('Valid Dates', () => {

    test('should accept valid date 15/06/2000', async ({ page }) => {
      const dayInput = page.getByLabel('Day');
      const monthInput = page.getByLabel('Month');
      const yearInput = page.getByLabel('Year');
      const checkBtn = page.getByRole('button', { name: 'Check Date' });
      const resultDiv = page.locator('#result');

      // Verify form is visible and ready
      await expect(dayInput).toBeVisible();
      await expect(monthInput).toBeVisible();
      await expect(yearInput).toBeVisible();

      // Enter valid date
      await dayInput.fill('15');
      await monthInput.fill('06');
      await yearInput.fill('2000');

      // Verify inputs are filled
      await expect(dayInput).toHaveValue('15');
      await expect(monthInput).toHaveValue('06');
      await expect(yearInput).toHaveValue('2000');

      // Click Check Date button
      await checkBtn.click();

      // Verify success message
      await expect(resultDiv).toContainText('correct');
      await expect(resultDiv).toHaveClass(/correct/);
    });

    test('should accept leap year date 29/02/2020', async ({ page }) => {
      const dayInput = page.getByLabel('Day');
      const monthInput = page.getByLabel('Month');
      const yearInput = page.getByLabel('Year');
      const checkBtn = page.getByRole('button', { name: 'Check Date' });
      const resultDiv = page.locator('#result');

      // Enter leap year date
      await dayInput.fill('29');
      await monthInput.fill('02');
      await yearInput.fill('2020');

      // Click Check Date button
      await checkBtn.click();

      // Verify success message with blue styling
      await expect(resultDiv).toContainText('correct');
      await expect(resultDiv).toHaveClass(/correct/);
    });

    test('should accept date 01/01/1900 (historical date)', async ({ page }) => {
      const dayInput = page.getByLabel('Day');
      const monthInput = page.getByLabel('Month');
      const yearInput = page.getByLabel('Year');
      const checkBtn = page.getByRole('button', { name: 'Check Date' });
      const resultDiv = page.locator('#result');

      // Enter historical date
      await dayInput.fill('01');
      await monthInput.fill('01');
      await yearInput.fill('1900');

      // Click Check Date button
      await checkBtn.click();

      // Verify success message
      await expect(resultDiv).toContainText('correct');
      await expect(resultDiv).toHaveClass(/correct/);
    });

    test('should accept date 31/12/2025 (last day of year)', async ({ page }) => {
      const dayInput = page.getByLabel('Day');
      const monthInput = page.getByLabel('Month');
      const yearInput = page.getByLabel('Year');
      const checkBtn = page.getByRole('button', { name: 'Check Date' });
      const resultDiv = page.locator('#result');

      // Enter last day of year
      await dayInput.fill('31');
      await monthInput.fill('12');
      await yearInput.fill('2025');

      // Click Check Date button
      await checkBtn.click();

      // Verify success message
      await expect(resultDiv).toContainText('correct');
      await expect(resultDiv).toHaveClass(/correct/);
    });

    test('should accept date with leading zeros 01/06/2000', async ({ page }) => {
      const dayInput = page.getByLabel('Day');
      const monthInput = page.getByLabel('Month');
      const yearInput = page.getByLabel('Year');
      const checkBtn = page.getByRole('button', { name: 'Check Date' });
      const resultDiv = page.locator('#result');

      // Enter date with leading zeros
      await dayInput.fill('01');
      await monthInput.fill('06');
      await yearInput.fill('2000');

      // Verify inputs with leading zeros
      await expect(dayInput).toHaveValue('01');
      await expect(monthInput).toHaveValue('06');

      // Click Check Date button
      await checkBtn.click();

      // Verify success message
      await expect(resultDiv).toContainText('correct');
      await expect(resultDiv).toHaveClass(/correct/);
    });

  });

  // ============================================================================
  // SECTION 2: INVALID DAYS
  // ============================================================================

  test.describe('Invalid Days', () => {

    test('should reject day value 0 (00/05/2020)', async ({ page }) => {
      const dayInput = page.getByLabel('Day');
      const monthInput = page.getByLabel('Month');
      const yearInput = page.getByLabel('Year');
      const checkBtn = page.getByRole('button', { name: 'Check Date' });
      const resultDiv = page.locator('#result');

      // Enter invalid day 0
      await dayInput.fill('00');
      await monthInput.fill('05');
      await yearInput.fill('2020');

      // Verify inputs are filled
      await expect(dayInput).toHaveValue('00');

      // Click Check Date button
      await checkBtn.click();

      // Verify error message
      await expect(resultDiv).toContainText('not correct');
      await expect(resultDiv).toHaveClass(/not-correct/);
    });

    test('should reject day value 32 (32/05/2020)', async ({ page }) => {
      const dayInput = page.getByLabel('Day');
      const monthInput = page.getByLabel('Month');
      const yearInput = page.getByLabel('Year');
      const checkBtn = page.getByRole('button', { name: 'Check Date' });
      const resultDiv = page.locator('#result');

      // Enter invalid day 32
      await dayInput.fill('32');
      await monthInput.fill('05');
      await yearInput.fill('2020');

      // Click Check Date button
      await checkBtn.click();

      // Verify error message
      await expect(resultDiv).toContainText('not correct');
      await expect(resultDiv).toHaveClass(/not-correct/);
    });

    test('should reject day value 99 (99/05/2020)', async ({ page }) => {
      const dayInput = page.getByLabel('Day');
      const monthInput = page.getByLabel('Month');
      const yearInput = page.getByLabel('Year');
      const checkBtn = page.getByRole('button', { name: 'Check Date' });
      const resultDiv = page.locator('#result');

      // Enter invalid day 99
      await dayInput.fill('99');
      await monthInput.fill('05');
      await yearInput.fill('2020');

      // Click Check Date button
      await checkBtn.click();

      // Verify error message
      await expect(resultDiv).toContainText('not correct');
      await expect(resultDiv).toHaveClass(/not-correct/);
    });

    test('should reject day with letter A', async ({ page }) => {
      const dayInput = page.getByLabel('Day');
      const monthInput = page.getByLabel('Month');
      const yearInput = page.getByLabel('Year');
      const checkBtn = page.getByRole('button', { name: 'Check Date' });
      const resultDiv = page.locator('#result');

      // Attempt to enter letter A in day field
      await dayInput.fill('A');
      
      // Verify non-numeric character is rejected
      await expect(dayInput).toHaveValue('');

      // Fill other fields
      await monthInput.fill('05');
      await yearInput.fill('2020');

      // Click Check Date button
      await checkBtn.click();

      // Verify form rejects the submission
      await expect(resultDiv).toContainText('not correct');
    });

    test('should reject day with letters abc', async ({ page }) => {
      const dayInput = page.getByLabel('Day');
      const monthInput = page.getByLabel('Month');
      const yearInput = page.getByLabel('Year');
      const checkBtn = page.getByRole('button', { name: 'Check Date' });
      const resultDiv = page.locator('#result');

      // Attempt to enter letters in day field
      await dayInput.fill('abc');
      
      // Verify non-numeric characters are rejected
      await expect(dayInput).toHaveValue('');

      // Fill other fields
      await monthInput.fill('05');
      await yearInput.fill('2020');

      // Click Check Date button
      await checkBtn.click();

      // Verify form rejects the submission
      await expect(resultDiv).toContainText('not correct');
    });

    test('should reject day with special characters !@#', async ({ page }) => {
      const dayInput = page.getByLabel('Day');
      const monthInput = page.getByLabel('Month');
      const yearInput = page.getByLabel('Year');
      const checkBtn = page.getByRole('button', { name: 'Check Date' });
      const resultDiv = page.locator('#result');

      // Attempt to enter special characters in day field
      await dayInput.fill('!@#');
      
      // Verify special characters are rejected
      await expect(dayInput).toHaveValue('');

      // Fill other fields
      await monthInput.fill('05');
      await yearInput.fill('2020');

      // Click Check Date button
      await checkBtn.click();

      // Verify form rejects the submission
      await expect(resultDiv).toContainText('not correct');
    });

    test('should reject invalid day for February non-leap year (30/02/2000)', async ({ page }) => {
      const dayInput = page.getByLabel('Day');
      const monthInput = page.getByLabel('Month');
      const yearInput = page.getByLabel('Year');
      const checkBtn = page.getByRole('button', { name: 'Check Date' });
      const resultDiv = page.locator('#result');

      // Enter impossible date (Feb 30)
      await dayInput.fill('30');
      await monthInput.fill('02');
      await yearInput.fill('2000');

      // Click Check Date button
      await checkBtn.click();

      // Verify error message - February 30 is not valid
      await expect(resultDiv).toContainText('not correct');
      await expect(resultDiv).toHaveClass(/not-correct/);
    });

    test('should reject invalid day for April (31/04/2000)', async ({ page }) => {
      const dayInput = page.getByLabel('Day');
      const monthInput = page.getByLabel('Month');
      const yearInput = page.getByLabel('Year');
      const checkBtn = page.getByRole('button', { name: 'Check Date' });
      const resultDiv = page.locator('#result');

      // Enter impossible date (April 31)
      await dayInput.fill('31');
      await monthInput.fill('04');
      await yearInput.fill('2000');

      // Click Check Date button
      await checkBtn.click();

      // Verify error message - April only has 30 days
      await expect(resultDiv).toContainText('not correct');
      await expect(resultDiv).toHaveClass(/not-correct/);
    });

  });

});
