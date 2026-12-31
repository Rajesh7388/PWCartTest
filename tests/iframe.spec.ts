import { test, expect } from '@playwright/test';

test('Validate iframe and frame handling', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/frames/');
  const vehframe = page.frameLocator("iframe[id='frame-one']");
  const vehinput = vehframe.locator('#RESULT_TextField-1');

  await vehinput.fill('Test Auto');
  await expect(vehinput).toHaveValue('Test Auto')

})