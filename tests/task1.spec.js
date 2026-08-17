const {chromium,test,expect} = require('@playwright/test');

test('Locators', async()=>{
 const browser = await chromium.launch(
    {
        headless: false,
    }
 );
 const page = await browser.newPage();
 await page.goto('https://www.facebook.com/');
 const pagefname = await  page.title();
 await expect(page).toHaveTitle(pagefname);
 console.log(pagefname);
 const pagetfnameUrl = await page.url();
 await expect(page).toHaveURL(pagetfnameUrl);
 console.log(pagetfnameUrl);

 await page.getByTestId('open-registration-form-button').click();

 const fields=[
    {selector:"//input[@name='firstname']",value:'soundarya'},
    {selector:"//input[@name='lastname']",value:'s'},
    {selector:"//input[@name='reg_email__']",value:'sound@gmail.com'},
    {selector:"//input[@name='reg_passwd__']",value:'9823237171'}

 ];
 for(let field of fields){
    await page.fill(field.selector,field.value);
 }
 
 await page.waitForTimeout(3000);
});