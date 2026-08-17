const {chromium,test,expect} = require('@playwright/test');
const arr=["soundarya","sound@gmail.com","7238391231","chennai"]
test('Locators', async()=>{
 const browser = await chromium.launch(
    {
        headless: false,
    }
 );
 const page = await browser.newPage();
 await page.goto('https://testautomationpractice.blogspot.com/');
 const pagefname = await  page.title();
 await expect(page).toHaveTitle(pagefname);
 console.log(pagefname);
 const pagetfnameUrl = await page.url();
 await expect(page).toHaveURL(pagetfnameUrl);
 console.log(pagetfnameUrl);
 await page.waitForTimeout(3000);

 const firstname = await page.locator("#name");
 await expect(page).toHaveURL(pagetfnameUrl)
 await firstname.fill(arr[0]);
 await page.waitForTimeout(3000);

 const email = await page.locator("#email");
 await expect(page).toHaveURL(pagetfnameUrl)
 await email.fill(arr[1]);
 await page.waitForTimeout(3000);

 const mnumber = await page.locator("#phone");
 await expect(page).toHaveURL(pagetfnameUrl)
 await mnumber.fill(arr[2]);
 await page.waitForTimeout(3000);

 const address = await page.locator("#textarea");
 await expect(page).toHaveURL(pagetfnameUrl)
 await address.fill(arr[3]);
 await page.waitForTimeout(3000);
});