import {test,expect, Browser} from "@playwright/test"

test ('Test 1 - Title',async ({page}) => {

    await page.goto('https://playwright.dev/')
    await expect(page).toHaveTitle(/Playwright/)
    console.log(await page.title())
    await page.getByRole("link",{name: 'Get started'}).click()
    await expect(page).toHaveURL(/intro/)
    console.log(await page.url())
    const header = page.getByRole("heading",{name:'Installation'})
    await expect(header).toHaveText('Installation')
    console.log(await header.textContent())
    
})

test ('Test 2',async ({page,browser}) => {
    const context = await browser.newContext()
    const newPage = await context.newPage()
    await page.goto('https://the-internet.herokuapp.com/login')
    const head = page.getByRole("heading",{name:'Login Page'}) 
    console.log(await head.textContent())
})

test ('Test 3',async ({page}) => {

    await page.goto('https://the-internet.herokuapp.com/login')
    const username = page.locator('#username')
    const password = page.locator('#password')
    const login = page.locator('#login')
    const sub = page.locator("//button[@type='submit']")
    await expect(username).toBeVisible()
    console.log(await username.textContent())
    await username.fill('tomsmith')
    await expect(username).toHaveValue('tomsmith')
    await password.fill('SuperSecretPassword!')
    await expect(password).toHaveValue('SuperSecretPassword!')
    await sub.click()
    await expect(login).not.toBeVisible()
})

test ('Test 4', async ({page})=>{

    await page.goto('https://playwright.dev/')
    const foot = page.locator('footer a[href*="github"]')
    await expect(foot).toBeVisible()
    console.log(await foot.textContent())
})

