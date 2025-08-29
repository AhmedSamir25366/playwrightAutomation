
const {test , expect} = require('@playwright/test');

test('Checkbox handling', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Multiple Checkboxes Handling
    const checkboxesLocators = [
        "//input[@id='sunday' and @type='checkbox']" ,
        "//input[@id='monday' and @type='checkbox']",
        "//input[@id='saturday' and @type='checkbox']"
    ];
    // check Multiple Checkboxes
    for(const checkboxLocator of checkboxesLocators) {
        await page.locator(checkboxLocator).check();
        
    }

      // uncheck Multiple Checkboxes
    for(const checkboxLocator of checkboxesLocators) {
        if(await page.locator(checkboxLocator).isChecked()) {
            await page.locator(checkboxLocator).uncheck();
        }
     
    }

     await page.waitForTimeout(5000); // pausing code


})