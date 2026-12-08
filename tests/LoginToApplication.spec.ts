
import {test, expect} from '@playwright/test';
 
test('Launching the browser',async({page})=>{
 
     await page.goto('https://www.google.com'); //
     await expect(page).toHaveTitle(/Google/);
     await page.waitForTimeout(5000);
 
});