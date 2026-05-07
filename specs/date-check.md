# Date Form Validation Test Plan

## Application Overview

The Date Check application is a form validation tool that accepts day, month, and year inputs and validates whether they constitute a valid calendar date. The form enforces strict format requirements (DD/MM/YYYY) and validates dates against actual calendar rules including leap years and month-specific day limits.

## Test Scenarios

### 1. Valid Dates

**Seed:** `tests/seed.spec.ts`

#### 1.1. Accept valid date 15/06/2000

**File:** `tests/valid-dates/valid-date-15-06-2000.spec.ts`

**Steps:**
  1. Navigate to the Date Check form and verify it loads successfully with three empty input fields (Day, Month, Year)
    - expect: Form is visible and ready for input
    - expect: All input fields are empty with placeholders DD, MM, YYYY
  2. Enter '15' in the Day field
    - expect: Day field shows '15'
    - expect: Cursor remains in the field
  3. Enter '06' in the Month field
    - expect: Month field shows '06'
  4. Enter '2000' in the Year field
    - expect: Year field shows '2000'
  5. Click the 'Check Date' button
    - expect: A success message 'correct' is displayed
    - expect: Message has blue background styling indicating valid date
    - expect: Form submission is allowed

#### 1.2. Accept leap year date 29/02/2020

**File:** `tests/valid-dates/valid-date-leap-year-29-02-2020.spec.ts`

**Steps:**
  1. Enter '29' in the Day field
    - expect: Day field shows '29'
  2. Enter '02' in the Month field
    - expect: Month field shows '02'
  3. Enter '2020' in the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Success message 'correct' is displayed
    - expect: Blue success styling is applied
    - expect: Leap year validation works correctly

#### 1.3. Accept date 01/01/1900

**File:** `tests/valid-dates/valid-date-01-01-1900.spec.ts`

**Steps:**
  1. Enter '01' in the Day field
    - expect: Day field shows '01'
  2. Enter '01' in the Month field
    - expect: Month field shows '01'
  3. Enter '1900' in the Year field
    - expect: Year field shows '1900'
  4. Click the 'Check Date' button
    - expect: Success message 'correct' is displayed
    - expect: Validation accepts historical dates from 1900

#### 1.4. Accept date 31/12/2025

**File:** `tests/valid-dates/valid-date-31-12-2025.spec.ts`

**Steps:**
  1. Enter '31' in the Day field
    - expect: Day field shows '31'
  2. Enter '12' in the Month field
    - expect: Month field shows '12'
  3. Enter '2025' in the Year field
    - expect: Year field shows '2025'
  4. Click the 'Check Date' button
    - expect: Success message 'correct' is displayed
    - expect: Last day of year validation works

#### 1.5. Accept date with leading zeros 01/06/2000

**File:** `tests/valid-dates/valid-date-leading-zeros-01-06-2000.spec.ts`

**Steps:**
  1. Enter '01' in the Day field with leading zero
    - expect: Day field shows '01'
  2. Enter '06' in the Month field
    - expect: Month field shows '06'
  3. Enter '2000' in the Year field
    - expect: Year field shows '2000'
  4. Click the 'Check Date' button
    - expect: Success message 'correct' is displayed
    - expect: Leading zeros are accepted in date format

### 2. Invalid Days

**Seed:** `tests/seed.spec.ts`

#### 2.1. Reject day value 0

**File:** `tests/invalid-days/invalid-day-0.spec.ts`

**Steps:**
  1. Enter '00' in the Day field
    - expect: Day field shows '00'
  2. Enter '05' in the Month field
    - expect: Month field shows '05'
  3. Enter '2020' in the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: Red error styling is applied
    - expect: Day value 0 is rejected as invalid

#### 2.2. Reject day value 32

**File:** `tests/invalid-days/invalid-day-32.spec.ts`

**Steps:**
  1. Enter '32' in the Day field
    - expect: Day field shows '32'
  2. Enter '05' in the Month field
    - expect: Month field shows '05'
  3. Enter '2020' in the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: Day value 32 is rejected
    - expect: Form prevents submission of invalid day

#### 2.3. Reject day value 99

**File:** `tests/invalid-days/invalid-day-99.spec.ts`

**Steps:**
  1. Enter '99' in the Day field
    - expect: Day field shows '99'
  2. Enter '05' in the Month field
    - expect: Month field shows '05'
  3. Enter '2020' in the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: Day value 99 exceeds maximum valid day

#### 2.4. Reject day with letter A

**File:** `tests/invalid-days/invalid-day-letter-a.spec.ts`

**Steps:**
  1. Attempt to enter 'A' in the Day field
    - expect: Letter 'A' is not accepted
    - expect: Day field remains empty or '0' is shown
  2. Enter '05' in the Month field
    - expect: Month field shows '05'
  3. Enter '2020' in the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Form rejects non-numeric characters for day

#### 2.5. Reject day with letters 'abc'

**File:** `tests/invalid-days/invalid-day-letters-abc.spec.ts`

**Steps:**
  1. Attempt to enter 'abc' in the Day field
    - expect: All letters are rejected
    - expect: Day field remains empty
  2. Enter '05' in the Month field and '2020' in Year field
    - expect: Month and Year are filled
  3. Click the 'Check Date' button
    - expect: Form rejects all alphabetic characters

#### 2.6. Reject day with special characters !@#

**File:** `tests/invalid-days/invalid-day-special-chars.spec.ts`

**Steps:**
  1. Attempt to enter '!@#' in the Day field
    - expect: Special characters are rejected
    - expect: Day field remains empty
  2. Enter '05' in the Month field and '2020' in Year field
    - expect: Other fields are filled
  3. Click the 'Check Date' button
    - expect: Form strips all non-numeric characters

#### 2.7. Reject invalid day for February non-leap year (30/2/2000)

**File:** `tests/invalid-days/invalid-day-30-feb-2000.spec.ts`

**Steps:**
  1. Enter '30' in the Day field
    - expect: Day field shows '30'
  2. Enter '02' in the Month field
    - expect: Month field shows '02'
  3. Enter '2000' in the Year field
    - expect: Year field shows '2000'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: February 30th is not a valid date

#### 2.8. Reject invalid day for April (31/4/2000)

**File:** `tests/invalid-days/invalid-day-31-april.spec.ts`

**Steps:**
  1. Enter '31' in the Day field
    - expect: Day field shows '31'
  2. Enter '04' in the Month field
    - expect: Month field shows '04'
  3. Enter '2000' in the Year field
    - expect: Year field shows '2000'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: April 31st is not a valid date

### 3. Invalid Months

**Seed:** `tests/seed.spec.ts`

#### 3.1. Reject month value 0

**File:** `tests/invalid-months/invalid-month-0.spec.ts`

**Steps:**
  1. Enter '15' in the Day field
    - expect: Day field shows '15'
  2. Enter '00' in the Month field
    - expect: Month field shows '00'
  3. Enter '2020' in the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: Month value 0 is invalid

#### 3.2. Reject month value 13

**File:** `tests/invalid-months/invalid-month-13.spec.ts`

**Steps:**
  1. Enter '15' in the Day field
    - expect: Day field shows '15'
  2. Enter '13' in the Month field
    - expect: Month field shows '13'
  3. Enter '2020' in the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: Month value 13 exceeds maximum (12)

#### 3.3. Reject month value 99

**File:** `tests/invalid-months/invalid-month-99.spec.ts`

**Steps:**
  1. Enter '15' in the Day field
    - expect: Day field shows '15'
  2. Enter '99' in the Month field
    - expect: Month field shows '99'
  3. Enter '2020' in the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: Month 99 is rejected

#### 3.4. Reject month with letters

**File:** `tests/invalid-months/invalid-month-letters.spec.ts`

**Steps:**
  1. Attempt to enter 'JA' in the Month field
    - expect: Letters are not accepted
    - expect: Month field remains empty
  2. Enter '15' in the Day field and '2020' in Year field
    - expect: Day and Year are filled
  3. Click the 'Check Date' button
    - expect: Form rejects non-numeric characters for month

#### 3.5. Reject month with special characters

**File:** `tests/invalid-months/invalid-month-special-chars.spec.ts`

**Steps:**
  1. Attempt to enter '!!' in the Month field
    - expect: Special characters are rejected
    - expect: Month field remains empty
  2. Enter '15' in the Day field and '2020' in Year field
    - expect: Day and Year are filled
  3. Click the 'Check Date' button
    - expect: Form strips special characters from month input

#### 3.6. Reject form submission with day and year only (missing month)

**File:** `tests/invalid-months/missing-month.spec.ts`

**Steps:**
  1. Enter '15' in the Day field
    - expect: Day field shows '15'
  2. Leave the Month field empty
    - expect: Month field is empty
  3. Enter '2020' in the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: Form requires all three fields to be filled

### 4. Invalid Years

**Seed:** `tests/seed.spec.ts`

#### 4.1. Reject year value 0

**File:** `tests/invalid-years/invalid-year-0.spec.ts`

**Steps:**
  1. Enter '15' in the Day field
    - expect: Day field shows '15'
  2. Enter '06' in the Month field
    - expect: Month field shows '06'
  3. Enter '0000' in the Year field
    - expect: Year field shows '0000'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: Year 0 is not valid

#### 4.2. Reject negative year (format not supported)

**File:** `tests/invalid-years/invalid-year-negative.spec.ts`

**Steps:**
  1. Attempt to enter '-100' in the Year field
    - expect: Negative sign is rejected
    - expect: Year field only accepts numeric characters
  2. Enter '15' in the Day field and '06' in Month field
    - expect: Day and Month are filled
  3. Click the 'Check Date' button
    - expect: Form does not accept negative years

#### 4.3. Reject year with letters

**File:** `tests/invalid-years/invalid-year-letters.spec.ts`

**Steps:**
  1. Attempt to enter '20AB' in the Year field
    - expect: Letters are rejected
    - expect: Year field only shows numeric characters
  2. Enter '15' in the Day field and '06' in Month field
    - expect: Day and Month are filled
  3. Click the 'Check Date' button
    - expect: Form rejects alphabetic characters in year field

#### 4.4. Reject year with special characters

**File:** `tests/invalid-years/invalid-year-special-chars.spec.ts`

**Steps:**
  1. Attempt to enter '20@0' in the Year field
    - expect: Special characters are rejected
    - expect: Year field only shows numeric input
  2. Enter '15' in the Day field and '06' in Month field
    - expect: Day and Month are filled
  3. Click the 'Check Date' button
    - expect: Form strips special characters from year input

#### 4.5. Reject form submission with day and month only (missing year)

**File:** `tests/invalid-years/missing-year.spec.ts`

**Steps:**
  1. Enter '15' in the Day field
    - expect: Day field shows '15'
  2. Enter '06' in the Month field
    - expect: Month field shows '06'
  3. Leave the Year field empty
    - expect: Year field is empty
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: Year is required for validation

### 5. Edge Cases & Partial Fills

**Seed:** `tests/seed.spec.ts`

#### 5.1. Reject form with only day filled

**File:** `tests/edge-cases/only-day-filled.spec.ts`

**Steps:**
  1. Enter '15' in the Day field
    - expect: Day field shows '15'
  2. Leave Month field empty
    - expect: Month field is empty
  3. Leave Year field empty
    - expect: Year field is empty
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: Form requires all three fields

#### 5.2. Reject form with only month filled

**File:** `tests/edge-cases/only-month-filled.spec.ts`

**Steps:**
  1. Leave Day field empty
    - expect: Day field is empty
  2. Enter '06' in the Month field
    - expect: Month field shows '06'
  3. Leave Year field empty
    - expect: Year field is empty
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed

#### 5.3. Reject form with only year filled

**File:** `tests/edge-cases/only-year-filled.spec.ts`

**Steps:**
  1. Leave Day field empty
    - expect: Day field is empty
  2. Leave Month field empty
    - expect: Month field is empty
  3. Enter '2020' in the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed

#### 5.4. Reject form with day and month only (missing year)

**File:** `tests/edge-cases/day-month-only.spec.ts`

**Steps:**
  1. Enter '15' in the Day field
    - expect: Day field shows '15'
  2. Enter '06' in the Month field
    - expect: Month field shows '06'
  3. Leave Year field empty
    - expect: Year field is empty
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed

#### 5.5. Reject form with day and year only (missing month)

**File:** `tests/edge-cases/day-year-only.spec.ts`

**Steps:**
  1. Enter '15' in the Day field
    - expect: Day field shows '15'
  2. Leave Month field empty
    - expect: Month field is empty
  3. Enter '2020' in the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed

#### 5.6. Reject form with month and year only (missing day)

**File:** `tests/edge-cases/month-year-only.spec.ts`

**Steps:**
  1. Leave Day field empty
    - expect: Day field is empty
  2. Enter '06' in the Month field
    - expect: Month field shows '06'
  3. Enter '2020' in the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed

#### 5.7. Reject day with single digit (format requirement: 2 digits)

**File:** `tests/edge-cases/day-single-digit.spec.ts`

**Steps:**
  1. Enter '5' in the Day field
    - expect: Day field shows '5'
  2. Enter '06' in the Month field
    - expect: Month field shows '06'
  3. Enter '2020' in the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: Day must be exactly 2 digits

#### 5.8. Reject month with single digit (format requirement: 2 digits)

**File:** `tests/edge-cases/month-single-digit.spec.ts`

**Steps:**
  1. Enter '15' in the Day field
    - expect: Day field shows '15'
  2. Enter '6' in the Month field
    - expect: Month field shows '6'
  3. Enter '2020' in the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: Month must be exactly 2 digits

#### 5.9. Reject year with 3 digits (format requirement: 4 digits)

**File:** `tests/edge-cases/year-three-digits.spec.ts`

**Steps:**
  1. Enter '15' in the Day field
    - expect: Day field shows '15'
  2. Enter '06' in the Month field
    - expect: Month field shows '06'
  3. Enter '200' in the Year field
    - expect: Year field shows '200'
  4. Click the 'Check Date' button
    - expect: Error message 'not correct' is displayed
    - expect: Year must be exactly 4 digits

#### 5.10. Handle extra digits in day field (maxlength=2)

**File:** `tests/edge-cases/day-extra-digits.spec.ts`

**Steps:**
  1. Attempt to enter '159' in the Day field
    - expect: Only the first 2 digits '15' are accepted
    - expect: Day field maxlength prevents extra digits
  2. Enter '06' in the Month field and '2020' in Year field
    - expect: Month and Year are filled
  3. Click the 'Check Date' button
    - expect: Validation works with truncated day

#### 5.11. Handle extra digits in month field (maxlength=2)

**File:** `tests/edge-cases/month-extra-digits.spec.ts`

**Steps:**
  1. Attempt to enter '067' in the Month field
    - expect: Only the first 2 digits '06' are accepted
  2. Enter '15' in the Day field and '2020' in Year field
    - expect: Day and Year are filled
  3. Click the 'Check Date' button
    - expect: Validation works with truncated month

#### 5.12. Handle extra digits in year field (maxlength=4)

**File:** `tests/edge-cases/year-extra-digits.spec.ts`

**Steps:**
  1. Attempt to enter '20200' in the Year field
    - expect: Only the first 4 digits '2020' are accepted
    - expect: Year field maxlength=4 prevents extra digits
  2. Enter '15' in the Day field and '06' in Month field
    - expect: Day and Month are filled
  3. Click the 'Check Date' button
    - expect: Validation works with truncated year

#### 5.13. Reject form with whitespace in any field

**File:** `tests/edge-cases/whitespace-input.spec.ts`

**Steps:**
  1. Attempt to enter '1 5' (with space) in the Day field
    - expect: Space character is rejected
    - expect: Only '15' remains if spaces are stripped
  2. Enter '06' in the Month field and '2020' in Year field
    - expect: Month and Year are filled
  3. Click the 'Check Date' button
    - expect: Form rejects whitespace in input

#### 5.14. Handle copy-paste of valid date

**File:** `tests/edge-cases/copy-paste-valid.spec.ts`

**Steps:**
  1. Copy and paste '15' into the Day field
    - expect: Day field shows '15'
  2. Copy and paste '06' into the Month field
    - expect: Month field shows '06'
  3. Copy and paste '2020' into the Year field
    - expect: Year field shows '2020'
  4. Click the 'Check Date' button
    - expect: Success message 'correct' is displayed
    - expect: Copy-paste functionality works correctly

#### 5.15. Handle copy-paste with invalid characters

**File:** `tests/edge-cases/copy-paste-invalid.spec.ts`

**Steps:**
  1. Copy and paste 'Day: 15' into the Day field
    - expect: Non-numeric characters are stripped
    - expect: Only '15' remains
  2. Enter '06' in the Month field and '2020' in Year field
    - expect: Month and Year are filled
  3. Click the 'Check Date' button
    - expect: Form handles pasted content with filtering

#### 5.16. Verify field styling for valid date

**File:** `tests/edge-cases/styling-valid-date.spec.ts`

**Steps:**
  1. Enter a valid date '15/06/2020' (15, 06, 2020)
    - expect: All input fields are filled with valid values
  2. Click the 'Check Date' button
    - expect: Result message displays with blue background color (valid styling)
    - expect: Message text color is blue indicating success

#### 5.17. Verify field styling for invalid date

**File:** `tests/edge-cases/styling-invalid-date.spec.ts`

**Steps:**
  1. Enter an invalid date '31/2/2020' (31, 02, 2020)
    - expect: All input fields are filled with invalid date combination
  2. Click the 'Check Date' button
    - expect: Result message displays with red background color (error styling)
    - expect: Message text color is red indicating error
