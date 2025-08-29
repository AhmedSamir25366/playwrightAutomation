
const {test , expect} = require('@playwright/test');

test("Handle dropdowns", async ({page})=> {
    await page.goto('https://testautomationpractice.blogspot.com/');

    // 1- check number of multiple Options in the dropdown - Approach 1
    const options1 = await page.locator('#country option');
     console.log("Number of options:", options1.length);
    await expect(options).toHaveCount(10);

     // 2- check number of multiple Options in  the dropdown - Approach 2
    const options2 = await page.$$('#country option');
    console.log("Number of options:", options2.length);
    await expect(options2.length).toBe(10);

     // 3- check presence of value in the dropdown - Approach 1
     // textContent() will return all the options(contents) under select tag in the form of string
     const contents = await page.locator("#country").textContent(); 
     await expect(contents.includes('Germany')).toBeTruthy(); // pass if the option is present 
     await expect(contents.includes('XYZ')).toBeTruthy(); // fail if the option is not present 


     // 4- check presence of value in the dropdown - Approach 2 - using looping
     const options = await page.$$('#country option');
     let status = false;
     // This Loop will read each and every option in the dropdown and returns the texts in the console
     for(const option of options) {
        console.log(await option.textContent());  
     }

     // or

      for(const option of options) {
        console.log(await option.textContent());  
        let value = await option.textContent();
        if(value.includes('France')) {
            status = true;
            break;
        }
     }
     expect(status).toBeTruthy();


     // 5- select one option from the dropdown using loop
    const options3 = await page.$$('#country option');
     // This Loop will read each and every option in the dropdown and returns the texts in the console
    for(const option of options3) {
        console.log(await option.textContent());  
        let value = await option.textContent();
        if(value.includes('France')) {
            await page.selectOption('#country', value);
            break;
        }
     }

    await page.waitForTimeout(5000); // code pausing 
     
})
