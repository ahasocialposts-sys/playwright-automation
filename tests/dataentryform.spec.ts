import { test, expect } from '@playwright/test';
import path from 'path';


test ('data Entry Form', async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")

await page.waitForTimeout(2000);


await page.locator("input[id='name']").fill("Sivaiah");

await page.locator("input[placeholder='Enter EMail']").fill("p.sivaiah@gmail.com");

await page.locator("input[placeholder='Enter Phone']").fill("9840549144");

//  const Malecheckbox= page.locator("input[id='male']");
    
//     Malecheckbox.check(); //for checkbox to check
//     expect(Malecheckbox).toBeChecked(); //to verify this checkbox is checked
 
//     const Femalecheckbox= page.locator("input[id='female']");
//     expect(Femalecheckbox).not.toBeChecked(); //to verify this checkbox is not checked
 
 //a[text()='Data Entry Form']/parent::h3
} )

test('Select options under dropdown country and color',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/') //launch the url
 
    await page.waitForTimeout(2000) //giving short delay
    await page.locator('#colors').scrollIntoViewIfNeeded();
    await page.locator("#country").selectOption('brazil');
    await page.waitForTimeout(2000)
    await expect(page.locator("#country")).toHaveValue("brazil");
    await page.locator("#colors").selectOption('white');
    await page.close()
});

test.beforeEach(async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/') //launch the url
    await page.waitForTimeout(2000) //giving short delay
});

test('dynamic start and stop button',async({page})=>{
    const startButton= page.getByText('START'); //Start button
    const stopButton=page.getByText('STOP'); //stop button
 
    //first check start button is visible and enabled
    await expect(startButton).toBeVisible();
    await expect(startButton).toBeEnabled();
 
    await startButton.click();
    await page.waitForTimeout(3000)
 
    //first check stop button is visible and enabled
    await expect(stopButton).toBeVisible();
    await expect(stopButton).toBeEnabled();
 
    await stopButton.click();

    //const startButton= page.getByRole('button',{name:'START'}); //Start button
    //const stopButton=page.getByRole('button',{name:'STOP'});  //stop button
 
});

test('Upload Single File',async({page})=>{
     
    const filePath=path.resolve('Files/excel.xlsx')  //your setting the file path
 
    await page.locator('#singleFileInput').setInputFiles(filePath);

    await page.waitForTimeout(5000);
 
    await page.getByRole('button',{name:'Upload Single File'}).click();
 
    await expect(page.locator('#singleFileStatus')).toContainText('excel.xlsx') //it verifies the uploaded file name
 
    await page.waitForTimeout(2000);
   
});

test('Multiple File Upload',async({page})=>{
 
    const files= [path.resolve('files/file.pdf'),
        path.resolve('files/sample.txt')]  //two files
 
   await page.locator('#multipleFilesInput').setInputFiles(files);
 
    await page.getByRole('button',{name:'Upload Multiple Files'}).click();
 
     await expect(page.locator('#multipleFilesStatus')).toContainText('file.pdf') //it verifies the uploaded file name
     await expect(page.locator('#multipleFilesStatus')).toContainText('sample.txt')
    await page.waitForTimeout(2000);
 
});

test('simple alert',async({page})=>{
 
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