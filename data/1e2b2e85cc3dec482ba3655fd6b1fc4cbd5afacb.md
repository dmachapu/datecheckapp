# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: invalid-months\invalid-month-letters.spec.ts >> Date Check Form >> Reject month letters
- Location: tests\invalid-months\invalid-month-letters.spec.ts:9:7

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  getByLabel('Day')
Expected: ""
Received: "15"
Timeout:  5000ms

Call log:
  - Expect "toHaveValue" with timeout 5000ms
  - waiting for getByLabel('Day')
    9 × locator resolved to <input id="day" type="text" maxlength="2" placeholder="DD" inputmode="numeric"/>
      - unexpected value "15"

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - heading "Date Check" [level=2] [ref=e3]
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]: Day
      - textbox "Day" [active] [ref=e7]:
        - /placeholder: DD
        - text: "15"
    - generic [ref=e8]:
      - generic [ref=e9]: Month
      - textbox "Month" [ref=e10]:
        - /placeholder: MM
    - generic [ref=e11]:
      - generic [ref=e12]: Year
      - textbox "Year" [ref=e13]:
        - /placeholder: YYYY
  - button "Check Date" [ref=e14] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Date Check Form', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto('/index.html');
  6  |     await page.waitForTimeout(1000);
  7  |   });
  8  | 
  9  |   test('Reject month letters', async ({ page }) => {
  10 |     const dayInput = page.getByLabel('Day');
  11 |     const monthInput = page.getByLabel('Month');
  12 |     const yearInput = page.getByLabel('Year');
  13 |     const checkBtn = page.getByRole('button', { name: 'Check Date' });
  14 |     const resultDiv = page.locator('#result');
  15 | 
  16 |     await dayInput.fill('15');
> 17 |     await expect(dayInput).toHaveValue('');
     |                            ^ Error: expect(locator).toHaveValue(expected) failed
  18 | 
  19 |     await monthInput.fill('JA');
  20 |     await expect(monthInput).toHaveValue('JA');
  21 | 
  22 |     await yearInput.fill('2020');
  23 |     await expect(yearInput).toHaveValue('2020');
  24 | 
  25 |     await checkBtn.click();
  26 | 
  27 |     await expect(resultDiv).toContainText('not correct');
  28 |     await expect(resultDiv).toHaveClass(/not-correct/);
  29 |   });
  30 | });
  31 | 
```