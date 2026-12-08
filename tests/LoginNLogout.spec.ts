
 import {test, expect} from '@playwright/test';

test('Launch the browser',async({page})=>{
 
     await page.goto('https://www.saucedemo.com/');
    // await expect(page).toHaveTitle(/saucedemo/);
 
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
   
   
     
     await page.getByPlaceholder('Username').fill('standard_user') //entering the username using fill
     
     await page.locator('#password').fill('secret_sauce')      //entering the password using fill inside locator we have written id
      
     await page.locator('#login-button').click() //used to click on login button
    await page.waitForTimeout(1000);
     await expect(page.getByText('Products')).toBeVisible();

     // Logout


 await page.locator('#react-burger-menu-btn').click()
 await page.waitForTimeout(2000);
 await page.getByText('Logout').click();
 await expect(page.getByText('Swag Labs')).toBeVisible();
});