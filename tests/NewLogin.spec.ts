import {test, expect, Page} from '@playwright/test';

//Create a function to reuse

async function login(page:Page,username:string,password:string){
    await page.goto("https://www.saucedemo.com/");
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
     await page.waitForTimeout(2000);
     await page.getByPlaceholder('Username').fill(username) //entering the username using fill
     await page.waitForTimeout(3000);
     await page.locator('#password').fill(password)      //entering the password using fill inside locator we have written id
     await page.waitForTimeout(3000);
     await page.locator('#login-button').click() //used to click on login button
     await page.waitForTimeout(3000);
 
}

// Calling Function

 test('Launch the Application and login', async({page})=>{
    await login(page,'standard_user','secret_sauce') //calling of a
});

// Select dropdown values

test('Select Dropdown values', async({page})=>{
    await login (page, 'standard_user', 'secret_sauce') //calling of a funtion
    await expect(page.getByText('Products')).toBeVisible();
    await page.locator('.product_sort_container').selectOption('Price (low to high)'); 
    await page.waitForTimeout (2000);
  //  await expect(page.locator('.product_sort_container')).toHaveText('Price (low to high)');

    await page.locator('.product_sort_container').selectOption({index:1});
});

//Verify the Spinner to disapper then verify the elements

test('verify dyamic catalog spinner',async({page})=>{
 await login(page,'standard_user','secret_sauce')
     await page.getByText('Open Menu').click();
     await page.getByText('Dynamic Catalog').click();
     await page.getByText('Spinner').click();
 
     await expect(page.locator('.dynamic_catalog_spinner_grid')).toBeHidden();
      await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();
 
 
});