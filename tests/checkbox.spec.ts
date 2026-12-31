import { test, expect } from '@playwright/test';
test('Test Checkbox', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  //const checkbox = page.locator('//input[@type="checkbox"][1]')
  const checkbox = page.locator('input[type="checkbox"]').first()
  await checkbox.check();
  await expect(checkbox).toBeChecked();
});