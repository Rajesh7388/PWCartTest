import {test,expect} from "@playwright/test"
test('Test 1,2,3,5,6',async ({page})=>{
    await page.goto("https://www.saucedemo.com/")
    const username = page.locator('#user-name')
    await username.fill('standard_user')
    await expect(username).toHaveValue('standard_user')
    const password = page.locator("input[name='password']")
    await password.fill('secret_sauce')
    await expect(password).toHaveValue('secret_sauce')
    const login = page.getByRole('button',{name: 'Login'})
    await login.click()
    await expect(page).toHaveURL(/inventory.html/)
    await expect(page.getByText("Products")).toBeVisible()
    const inventory = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    const slb = inventory.getByRole('button',{name:'Add to cart'})
    await slb.click()
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1')
})

test('Test 4',async ({page})=>{
    await page.goto("https://the-internet.herokuapp.com/dropdown")
    const dropdown = page.locator("#dropdown")
    await dropdown.selectOption('2')
    await expect(dropdown).toHaveValue('2')
})

test.skip('Test 7', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/challenging_dom');
    const barLink = page.getByRole('link', { name: 'bar' });
    await expect(barLink).toBeVisible();
});

test('Test 8', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes')
    const chkbox1 = page.locator('input[type="checkbox"]').nth(0)
    await chkbox1.check();
    await expect(chkbox1).toBeChecked();

    const chkbox2 = page.locator('input[type="checkbox"]').nth(1)
    await chkbox2.uncheck()
    await expect(chkbox2).not.toBeChecked()
})

test('Test 9', async ({page})=> {
    await page.goto("https://www.saucedemo.com/");
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory.html/);
    const slb = page.locator("//div[@class='inventory_item'][contains(.,'Sauce Labs Backpack')]")
    await expect(slb).toBeVisible()
})

test.skip('Test 10', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory.html/);

    const items = await page.locator('.inventory_item').all();

    expect(items.length).toBe(6);

    for (const item of items) {
        await item.getByRole('button', { name: 'Add to cart' }).click();
    }

    await expect(page.locator('.shopping_cart_badge')).toHaveText('6');

});
