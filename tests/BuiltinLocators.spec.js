


const {test , expect} = require('@playwright/test');

test('BuiltinLocators', async ({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    const logo = await page.getByAltText('company-branding'); // we capture the image by using getByAltText() 

    // check visibility of the logo image 
    await expect(logo).toBeVisible(); // assertion

    // Login functionality 
    const username = await page.getByPlaceholder('Username').fill('Admin');
    const password = await page.getByPlaceholder('password').fill('admin123');
    await page.getByRole('button', {type: 'submit'} ).click();
    const name = await page.locator("//p[@class='oxd-userdropdown-name']").textContent();

    await expect(await page.getByText('test2 Murthy')).toBeVisible(); // assertion Approach 1
    await expect(await page.getByText(name)).toBeVisible(); // assertion Approach  2


})
