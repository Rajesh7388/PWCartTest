import {test,expect} from "@playwright/test"
test("Test 1",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/checkboxes")
    const chkbox2 = page.locator("input[type='checkbox']").nth(1)
    await chkbox2.uncheck()
    await expect(chkbox2).not.toBeChecked()
})

test("Test 3",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/")
    await expect(page.getByRole("heading", { name: 'Welcome to the-internet' })).toBeVisible()
    const link = page.getByRole("link",{name:'Save Progress'})
})

