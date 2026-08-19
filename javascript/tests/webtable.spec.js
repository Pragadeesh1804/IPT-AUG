import {test} from '@playwright/test';

test('test extraction',async({page})=>{
    await page.pause();
    await page.goto('https://www.amazon.in/');
   
    await page.waitForSelector('select[title="search in"]')
    const option = await page.locator('select[title="search in"] option');
    console.log(await option.count());
    console.log(await option.allInnerTexts());
})




