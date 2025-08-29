
const {test, expect} = require('@playwright/test');

test('handle inputbox', async ({page})=> {
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register');

    // Inputbox - firstname
    await expect(await page.locator("//input[@placeholder='First Name'")).toBeVisible();
    await expect(await page.locator("//input[@placeholder='First Name'")).toBeEmpty();
    await expect(await page.locator("//input[@placeholder='First Name'")).toBeEditable();
    await expect(await page.locator("//input[@placeholder='First Name'")).toBeEnabled();

    await page.locator("//input[@placeholder='First Name'").fill("John");


    await page.waitForTimeout(5000); // pausing code 
   

})