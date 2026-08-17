import {chromium, test, expect } from '@playwright/test';

test('test', async () => {
  const browser = await chromium.launch(
    {
        headless: false,
    } 
 );
 const page = await browser.newPage();
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.getByRole('button', { name: 'Point Me' }).click();
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Copy Text' }).click();
  await page.waitForTimeout(3000);
  await page.locator('#draggable').click({
    button: 'right'
  });
  await page.waitForTimeout(3000);
});