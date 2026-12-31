import { test, expect } from '@playwright/test';

test('InValid Login', async ({ page }) => {
 
await page.goto("https://eventhub.rahulshettyacademy.com/login")
await page.locator('#email').fill("alchemist7388@gmail.com")
await page.locator ('#password').fill('Wolfsrain#12')
await page.locator("#login-btn").click()
const errmsg = page.getByText("Invalid email or password")
await expect (errmsg).toBeVisible()
console.log(await errmsg.textContent())
})

test('Register', async ({ page }) => {
 
await page.goto("https://eventhub.rahulshettyacademy.com/login")
await page.getByText('Register').click()
await page.getByPlaceholder("you@email.com").fill('alchemist7388@gmail.com')
await page.locator("#register-password").fill('Wolfsrain#12')
await page.getByPlaceholder("Repeat your password").fill('Wolfsrain#12')
await page.getByRole("button",{name: 'Create Account'}).click()
console.log('Account created')
})