
const {test, expect} = require('@playwright/test');

test('handle inputbox', async ({page})=> {
    await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2F');

   await page.locator('#gender-male').check();
   // or
   await page.check('#gender-male');

   // Assertions
   await expect(await page.locator('#gender-male')).toBeChecked();
   
   await expect(await page.locator('#gender-male').isChecked()).toBeTruthy(); // male - true

   await expect(await page.locator('#gender-female').isChecked()).toBeFalsy(); // female - false 

   await page.waitForTimeout(5000); // pausing code


})