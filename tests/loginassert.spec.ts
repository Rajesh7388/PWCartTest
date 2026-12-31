import { test, expect } from '@playwright/test';
test ('Test 3',async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login')
    const username = page.locator('#username')
    await username.fill('testuser')
    await expect(username).toHaveValue('testuser')
})