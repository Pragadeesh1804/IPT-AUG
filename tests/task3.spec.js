const {chromium,test,expect} =require('@playwright/test');
const exp = require('constants');

test('Khols page launch', async ()=>{

    const browser = await chromium.launch({
        headless : false
    });
    const page = await browser.newPage();
    await page.goto('https://www.kohls.com/');

    const pageTitle = await page.title();
    await expect(page).toHaveTitle(pageTitle);

    const sugg = await page.$$("//div[@class='sp--nav sp--offers-block']/descendant::li");

    for(const each of sugg){
        const eachText = await each.innerText();
       console.log(eachText);
               
    }
}

);

