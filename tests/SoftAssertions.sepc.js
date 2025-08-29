
const {test , expect}  = require('@playwright/test');

test("Soft Assertions" , async ({page})=>{
    await page.goto('https://demoblaze.com/');

    // Hard Assertions
    await expect(page).toHaveTitle('STORE123'); // Title (wrong) so the hard assertion will definitly fail
    await expect(page).toHaveURL('https://demoblaze.com/'); // URL 

    await expect(page.locator('.navbar-brand')).toBeVisible(); // Visibility 


})