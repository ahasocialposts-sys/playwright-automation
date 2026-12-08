import {test,expect,Page} from '@playwright/test';
import path from 'path';
 
 
 
 
//before the start of each test
 
test.beforeEach(async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/') //launch the url
    await page.waitForTimeout(10000) //giving short delay
});
 
test('Data Entry Form',async({page})=>{
 
    await page.locator("input[id='name']").fill("Test Automation")
 
    await page.locator("input[placeholder='Enter EMail']").fill("abcd@gmail.com")
 
    await page.locator("input[placeholder='Enter Phone']").fill('8904392121')
 
    await page.locator("//label[text()='Address:']/following-sibling::textarea").fill("Main Road ,Main Street, India,Country")
 
    const Malecheckbox= page.locator("input[id='male']");
    await Malecheckbox.check(); //for checkbox to check
    await expect(Malecheckbox).toBeChecked(); //to verify this checkbox is checked
 
    const Femalecheckbox= page.locator("input[id='female']");
    await expect(Femalecheckbox).not.toBeChecked(); //to verify this checkbox is not checked
 
 
});
 
test('Select options under dropdown country and color',async({page})=>{
   
    await page.locator('#colors').scrollIntoViewIfNeeded();
    await page.locator("#country").selectOption('brazil');
    await page.waitForTimeout(2000)
    await expect(page.locator("#country")).toHaveValue("brazil");
    await page.locator("#colors").selectOption('white');
 
});
 
test('dynamic start and stop button',async({page})=>{
    const startButton= page.getByRole('button',{name:'START'}); //Start button
    const stopButton=page.getByRole('button',{name:'STOP'});  //stop button
 
    //first check start button is visible and enabled
    await expect(startButton).toBeVisible();
    await expect(startButton).toBeEnabled();
 
    await startButton.click();
 
    //first check stop button is visible and enabled
    await expect(stopButton).toBeVisible();
    await expect(stopButton).toBeEnabled();
 
    await stopButton.click();
 
});
 
 
test('Upload Single File',async({page})=>{
     
    const filePath=path.resolve('files/excel.xlsx')  //your setting the file path
 
    await page.locator('#singleFileInput').setInputFiles(filePath);
 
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
        expect(dialog.message()).toBe('I am an alert box!')
        await dialog.dismiss() //this command is used to handle the alert and click on ok button
    });
 
    await page.waitForTimeout(2000);
    await page.getByText('Simple Alert').click()
     await page.waitForTimeout(3000);
 
});
test('Prmopt alert',async({page})=>{
 
    page.once('dialog',async dialog=>{
        console.log(dialog.message());
        expect(dialog.message()).toBe('Please enter your name:')
        await dialog.accept('Nagarjun and Allu Krishna')
         //this command is used to handle the alert and click on ok button
    });
 
    await page.waitForTimeout(2000);
    await page.getByText('Prompt Alert').click()
     await page.waitForTimeout(3000);
 
});
 
 
test('New Tab',async({page})=>{
 
    //start waiting for the new tab to open
 
    const newTabPromise = page.waitForEvent('popup');  //original page is waiting for the new tab to open
    await page.getByText('New Tab').click();
    await page.waitForTimeout(2000);
 
    const newTab= await newTabPromise; //new tab opens after clicking the new tab button
     await page.waitForLoadState();
    await page.waitForTimeout(2000);
    await expect(newTab).toHaveURL('https://www.pavantestingtools.com/');
 
    await newTab.close();
    await page.bringToFront(); //coming to previous tab
    await page.waitForTimeout(3000);
 
});

 test('New window',async({page})=>{
 //start waiting for the new Window to open
 
    const newWindowPromise = page.waitForEvent('popup');  //original page is waiting for the new tab to open
    await page.getByText('Popup Windows').click();
    await page.waitForTimeout(2000);
 
    const window= await newWindowPromise; //new Window opens after clicking the new tab button
     await page.waitForLoadState();
    await page.waitForTimeout(2000);
    console.log(await page.title())
    await expect(window).toHaveURL('https://www.selenium.dev/');
 
    await window.close();
    await page.bringToFront(); //coming to previous window
 
});

test('Handling more than one window',async({page})=>{
 const orginalWindow=page;
 
 const firstwrindow1=page.waitForEvent('popup');
 await page.getByText('Popup Windows').click();
  await page.waitForTimeout(2000);
  const window=await firstwrindow1;
  await window.waitForLoadState();
  console.log(await window.title());
  await expect(window).toHaveURL('https://www.selenium.dev/');
  await expect(window).not.toHaveURL('https://www.pavantestingtools.com/');
 await window.close();
 
 const secondwindow=page.waitForEvent('popup');
 
 await orginalWindow.bringToFront();//this command is used to bring the original page to front
  await page.waitForTimeout(2000);
    console.log(await page.title())
});
 
// Mouse over actions testing for hidden options

test('mouse hover action',async({page})=>{
 
    const mousehover=page.getByText('Point Me');
 
    const mobiles=page.locator('.dropdown-content',{hasText:'Mobiles'});
 
    const laptops=page.locator('.dropdown-content',{hasText:'Laptops'});
   
    await expect(mobiles).toBeHidden();
    await expect(laptops).toBeHidden();
    await page.waitForTimeout(2000);
    await mousehover.hover();
     await page.waitForTimeout(2000);
     await expect(mobiles).toBeVisible();
     await expect(laptops).toBeVisible();
 
     await mobiles.click();
 
 
});

// Double Click action Testing 

test('double click action',async({page})=>{
 
     await page.getByText('Copy Text').dblclick();// double click
 await page.waitForTimeout(2000);
 await expect(page.locator('#field2')).toHaveValue('Hello World!');
  await page.waitForTimeout(2000);
 
});

// Drag and Drop testing

test('Drag and Drop action',async({page})=>{
  const source =page.locator('#draggable')
  const target=page.locator('#droppable')
 
  await source.dragTo(target);
  await page.waitForTimeout(2000);
  await expect(target).toHaveText('Dropped!');
});

// Verify Labels and Links 

test('verify labels and links',async({page})=>{
 
await page.getByText('Samsung').scrollIntoViewIfNeeded(); // Scroll to the element

  await expect(page.getByText('Samsung',{exact:true})).toBeVisible();  //label
 
  await expect(page.getByRole('link',{name:'Apple',exact:true})).toBeVisible();
 
  const label =['Samsung','Real Me','Moto']
 
  const links =['Apple','Lenovo','Dell']
 
  for(const linknames of links){
    await expect(page.getByRole('link',{name:linknames,exact:true})).toBeVisible();
  }
});

// Dynamic values verification

test('Capture Dyanamic Values',async({page})=>{
const values=await page.locator('#displayValues strong');
 
const chromeprocess=await values.nth(0).textContent();
const memorsize= await values.nth(1).textContent();

const networkspeed=await values.nth(2).textContent();
const diskspace= await values.nth(3).textContent();
 
console.log(chromeprocess);
console.log(memorsize);

console.log(networkspeed);
console.log(diskspace);
 
});

//Download file and verify the downloaded file name

test('Download text file',async({page})=>{
   await page.getByText('Download Files').click();
 
   await page.locator('#inputText').fill("I am downloading a file")
   await page.waitForTimeout(2000);
   await page.locator('#generateTxt').click()
   await page.locator('#txtDownloadLink').waitFor({state:'visible'})
 
   const downloadPromise=page.waitForEvent('download');
 
   await page.locator('#txtDownloadLink').click();
 
   const download=await downloadPromise;
   await download.saveAs(path.resolve('downloads',download.suggestedFilename()))
   expect(download.suggestedFilename()).toContain('info.txt');
});


test('verify static table size',async({page})=>{
 
  const table = page.locator('table[name="BookTable"]')
   
  await expect(table.locator('tr')).toHaveCount(7); //verifying the number of rows in the table
 
  await expect(table.locator('th')).toHaveCount(4); //verifying the number of col in the table
 
  await expect(table.locator('td')).toHaveCount(24);
 
  await expect(table.locator('th')).toHaveText(['BookName','Author','Subject','Price'])
 
});
 
test('verify subject in the table',async({page})=>{
  const subjects =page.locator('table[name="BookTable"] tr td:nth-child(3)')
  const author = page.locator('table[name="BookTable"] tr td:nth-child(2)')
 
  await expect(subjects).toHaveText(['Selenium','Java','Javascript','Selenium','JAVA','Javascript'])
   await expect(author).toHaveText(['Amit','Mukesh','Animesh','Mukesh','Amod','Amit'])

});

// Pagination script

test.only('select desktop computer from the pagination table',async({page})=>{
 
    const pagecount =await page.locator('#pagination li a').count();
 
    let desktopcamera= page.getByText('Desktop Computer')
 
    for(let i=0; i< pagecount; i++){
        if(await desktopcamera.count()==0){
            await page.locator('#pagination li a').nth(i).click();
            await page.waitForTimeout(2000)
            expect(desktopcamera).toBeVisible()
    }
}
 
});
