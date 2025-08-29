

const {test, expect} = require ('@playwright/test');

test('AssertionsTest', async ({page})=>{

    // open app url
    await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2F');

    // Assertions

    //1) check URL of the Page
    await expect(page).toHaveURL('https://demo.nopcommerce.com/register?returnUrl=%2F'); // URL 

    //2) check Title of the Page
    await expect(page).toHaveTitle('nopCommerce demo store. Register'); // Title 

    //3) check visibility of an element - expect(locator).toBeVisible()
    const logoElement  = await page.locator('.header-logo');
    await expect(logoElement).toBeVisible(); // Visibility of an element

    //4) check enablement of an element expect(locator).toBeEnabled()
    const searchStoreBox = await page.locator("#small-searchterms");
    await expect(searchStoreBox).toBeEnabled();

    //5) check disablement of an element - expect(locator).toBeDisabled()
    const submitButton = page.locator('#submitBtn');
    await expect(submitButton).toBeDisabled();

    //6) check selectness of an element - expect(locatro).toBeChecked()
    const maleRadioButton = await page.locator('#gender-male');
    await expect(maleRadioButton).toBeChecked();

    //7) check if the element has a particular attribute - expect(locator).toHaveAttribute()
    const regButton = await page.locator('#register-button');
    await expect(regButton).toHaveAttribute('type', 'submit');

    //8) check if the element has a particular text - expect(locator).toHaveText() or expect(locator).toConatinText()
    await page.locator('.page-title h1').toHaveText('Register'); // full text 
    await page.locator('.page-title h1').toContainText('Reg'); // partial text

    //9) check if the element has a particular value - expect(locator).toHaveValue()
    const emailInput = await page.locator('#Email');
    await emailInput.fill('test@dem.com');
    await expec(emailInput).toHaveValue('test@dem.com');

    //10) check the count of the elements - expect(locator).toHaveCount()
    const options = await page.locator('select[name = "DateOfBirthMonth] option');
    await expect(options).toHaveCount(13); 





})

