import {test, expect} from '@playwright/test';
 
test('Launching the browser',async({page})=>{
 
     await page.goto('https://www.saucedemo.com/');
    // await expect(page).toHaveTitle(/saucedemo/);
 
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
   
   
     
     await page.getByPlaceholder('Username').fill('standard_user') //entering the username using fill
     
     await page.locator('#password').fill('secret_sauce')      //entering the password using fill inside locator we have written id
      
     await page.locator('#login-button').click() //used to click on login button
    await page.waitForTimeout(1000);
     await expect(page.getByText('Products')).toBeVisible();
 
 
 
});
 
test('Count total number of products',async({page})=>{
       await page.goto('https://www.saucedemo.com/');
    // await expect(page).toHaveTitle(/saucedemo/);
 
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
 
     await page.waitForTimeout(3000);
     await page.getByPlaceholder('Username').fill('standard_user') //entering the username using fill
      await page.waitForTimeout(3000);
     await page.locator('#password').fill('secret_sauce')      //entering the password using fill inside locator we have written id
      await page.waitForTimeout(3000);
     await page.locator('#login-button').click() //used to click on login button
    await page.waitForTimeout(3000);
     await expect(page.getByText('Products')).toBeVisible();
 
     const productNamescount=await page.locator('.inventory_item_name').count();
     console.log("Product name"+productNamescount);
     //verify the count
     expect(productNamescount).toBe(6);
});
 

test('Login and Add Product to the Cart',async({page})=>{
await page.goto('https://www.saucedemo.com/');
 
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
     await page.getByPlaceholder('Username').fill('standard_user') //entering the username using fill
     await page.locator('#password').fill('secret_sauce')      //entering the password using fill inside locator we have written id
     await page.locator('#login-button').click() //used to click on login button
     await expect(page.getByText('Products')).toBeVisible();
 
     //Add Product to the Cart
     await page.locator('#add-to-cart-sauce-labs-backpack').click();
 
     await expect(page.getByText('Remove')).toBeVisible();
});


test.only('Login with invalid user',async({page})=>{
     await page.goto('https://www.saucedemo.com/');
     await expect(page.getByText('Swag Labs')).toBeVisible();
     await page.getByPlaceholder('Username').fill('locked_out_user') //entering the username using fill
     await page.locator('#password').fill('secret_sauce')      //entering the password using fill inside locator we have written id
     await page.locator('#login-button').click()
   
     await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.')).toBeVisible();
     await expect(page.getByRole('button',{name:'Dismiss error'})).toBeVisible();
 
 
});

 