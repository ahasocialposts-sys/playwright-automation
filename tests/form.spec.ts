import { test, expect } from '@playwright/test';
import path from 'path';


test ('data Entry Form1', async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")

await page.waitForTimeout(2000);


await page.locator("input[id='name']").fill("Sivaiah");

await page.locator("input[placeholder='Enter EMail']").fill("p.sivaiah@gmail.com");

await page.locator("input[placeholder='Enter Phone']").fill("9840549144");
await page.waitForTimeout(2000);
await page.locator("input[id='alertBtn']").click();

//  const Malecheckbox= page.locator("input[id='male']");
    
//     Malecheckbox.check(); //for checkbox to check
//     expect(Malecheckbox).toBeChecked(); //to verify this checkbox is checked
 
//     const Femalecheckbox= page.locator("input[id='female']");
//     expect(Femalecheckbox).not.toBeChecked(); //to verify this checkbox is not checked
 
 //a[text()='Data Entry Form']/parent::h3

 
} )


test('simple alert1',async({page})=>{
 
    page.once('dialog',async dialog=>{
        console.log(dialog.message());
        expect(dialog.message).toBe('I am an alert box!')
        await dialog.accept(); //this command is used to handle the alert and click on ok button
    });
 
    await page.waitForTimeout(2000);
    await page.getByText('Simple Alert').click()
     await page.waitForTimeout(3000);
 
});


test('Prmopt alert',async({page})=>{
 
    page.once('dialog',async dialog=>{
        console.log(dialog.message());
        expect(dialog.message).toBe('Please enter your name:')
        await dialog.accept('Nagarjun and Allu Krishna')
         //this command is used to handle the alert and click on ok button
    });
 
    await page.waitForTimeout(2000);
    await page.getByText('Prompt Alert').click()
     await page.waitForTimeout(3000);
 
});