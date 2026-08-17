import {test} from '@playwright/test';

test('Instagram', async({page}) =>
    await page.goto('https://www.instagram.com/');
let url = await page.url();
let title = await page.title();
console.log(url);
console.log(title);
// await page.screenshot({path:'./screen_shot.png
// await page.goto('https//www.flipkart.com/')
// await page.waitForTimeout(40000)
await page.goBack();
await page.waitForTimeout(40000)
await page.reload();
await page.waitForTimout(40000)
await page.goForWard();
await page.waitForTimeout(40000)

})