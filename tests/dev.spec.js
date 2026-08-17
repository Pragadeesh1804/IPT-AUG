import {test} from "@playwirght/test";
test ('DOM Popuup',async({page})=>{
    await page.goto('https://www.makemytrip.com');

    try{
        await page.waitForSelector('[class="commonmodal_close"]');
        await page.getByRole('button',click());
    }
    catch{
        console.log('popup not appeared');
    }
    try{
        await page.waitForSelector('[class="font14 fullWidth"]');
        await page.locator('[class="font14 fullWidth"]').fill('9080417714');
    }
    catch{

    }    
})