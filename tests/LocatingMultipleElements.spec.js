
import {test, expect} from '@playwright/test';


test('LocateMultipleElements', async ({page})=>{
    await page.goto("https://demoblaze.com/");

    // Returning all the links which are present in the page
    const links = await page.$$('a'); 

    // Printing the test of each link 
  
    for(const link of links ) {
        const linktext = await link.textContent(); 
        console.log(linktext);
    }
       
    // or 

    for(var i = 0; i < links.length; i++) {
        const linkText = await links[i].textContent();
        console.log(linkText);
    }

    // Returning all product names from the home page

    // It will wait till all products be displayed in the web page
    page.waitForSelector("//div[@id='tbodyid']//div//h4/a"); 
    const productNames = await page.$$("//div[@id='tbodyid']//div//h4/a");
    for(const productName of productNames) {
       const productName = await productName.textContent();
       console.log(productName)
    }


})