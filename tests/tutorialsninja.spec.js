
const {test , expect} = require('@playwright/test');

test('HomePageTest', async ({page})=>{

    await page.goto('https://tutorialsninja.com/demo/index.php?route=common/home');

    const pageTitle = page.title();

    console.log('page title is:' + pageTitle);

    await expect(page).toHaveTitle('Your Store');

    const pageURL = page.url();

    console.log('page url is: ' + pageURL);

    await expect(page).toHaveURL('https://tutorialsninja.com/demo/index.php?route=common/home');

    page.close();



} )