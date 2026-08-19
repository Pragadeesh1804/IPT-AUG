// import {test,expect} from '@playwright/test';

// test('tools',async{(page)} => {
//     await page.goto('https://demoqa.com/text-box');
//     // await expect(page.locator('//https://demoqa.com/text-box)')).tobeEnable();
//     await expect(page.locator("#userName")).toBeEditable();
//     await page.locator("#userName").fill(pargadeesh);
//     await expect(page.locator("#userName")).toHaveValue('pragadeesh')


// // })()

// import {test, expect} from '@playwright/test';

// test('toolbox', async ({page}) => {
//     await page.goto("http://demoqa.com/webtables ");
//     await expect(page.locator('//div[@class="col-12 mt-4 col-md-6 col-xl-7"]')).toBeEnable();
    
//})




import { test, expect } from '@playwright/test';

test('Web Table Operations', async ({ page }) => {

    await page.goto('https://demoqa.com/webtables');

    const firstName = 'pragadeesh';
    const lastName = 's';
    const email = `pragadeesh18pragi@gmail.com`;

    await page.locator('#addNewRecordButton').click();

    const modal = page.locator('.modal-content');

    await modal.locator('#firstName').fill(firstName);
    await modal.locator('#lastName').fill(lastName);
    await modal.locator('#userEmail').fill(email);
    await modal.locator('#age').fill('25');
    await modal.locator('#salary').fill('150000');
    await modal.locator('#department').fill('SDET');

    await modal.locator('#submit').click();

    const devRow = page.locator('table tbody tr')
        .filter({ hasText: firstName });

    await expect(devRow).toHaveCount(1);
    await expect(devRow).toContainText(lastName);

    const vegaRow = page.locator('table tbody tr')
        .filter({ hasText: 'Vega' });

    await expect(vegaRow).toHaveCount(1);

    await vegaRow.locator('[title="Edit"]').click();

    await modal.locator('#age').fill('45');
    await modal.locator('#submit').click();

    await expect(vegaRow).toContainText('45');

    const cantrellRow = page.locator('table tbody tr')
        .filter({ hasText: 'Cantrell' });

    await expect(cantrellRow).toHaveCount(1);

    await cantrellRow.locator('[title="Delete"]').click();

    await expect(cantrellRow).toHaveCount(0);

    console.log('All web table operations completed successfully');
});
