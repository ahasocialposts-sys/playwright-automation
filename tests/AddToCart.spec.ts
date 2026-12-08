
import {test, expect} from '@playwright/test';
test('Login and Add Product to the Cart',async({page})=>{
await page.goto('https://www.saucedemo.com/');
 
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
     await page.getByPlaceholder('Username').fill('standard_user') //entering the username using fill
     await page.locator('#password').fill('secret_sauce')      //entering the password using fill inside locator we have written id
     await page.locator('#login-button').click() //used to click on login button
     await expect(page.getByText('Products')).toBeVisible();
 
     //verification of price
     const productPriceText= await page.locator('.inventory_item_price').nth(0).innerText(); //$29.99
     console.log(productPriceText)
 
     //Add Product to the Cart
     await page.locator('#add-to-cart-sauce-labs-backpack').click();
 
     await expect(page.getByText('Remove')).toBeVisible();
 
     await page.locator('.shopping_cart_link').click();
     
     const cartPriceText=await page.locator('.inventory_item_price').innerText()
     console.log(cartPriceText)
 
     //Assert prices matches exactly  
     expect(productPriceText).toBe(cartPriceText)
 
     expect(await page.getByText('Checkout')).toBeEnabled();
     await page.getByText('Checkout').click();
 
     //entering the details
     await page.getByPlaceholder('First Name').fill('Allu Krishna')
     await page.getByPlaceholder('Last Name').fill('Aruna')
     await page.locator('#postal-code').fill('12121')
 
     await page.locator('#continue').click()
 
     await page.getByText('Finish').click()
 
     await page.getByRole('heading',{name:'Thank you for your order!'})
 
     //partial verification of text
     await page.getByText('Your order has been dispatched',{exact:false})
     //full text
     await page.getByText('Your order has been dispatched, and will arrive just as fast as the pony can get there!',{exact:true})
 
 
});