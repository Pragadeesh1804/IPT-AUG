import {test, expect} from '@playwright/test'

test("facebook", async({page}) => {
  await page.goto(`https://www.facebook.com/`);

  const pagetitle = await page.title();
  console.log(`page title is ${pagetitle}`)

  const pageURL = await page.url();
  console.log(`page url is ${pageURL}`);

  await expect(page).toHaveTitle(`Facebook`);
  await expect(page).toHaveURL(`https://www.facebook.com/`)
})





test('demo_site',async({page}) => {
  await page.goto('https://demoqa.com/text-box')
  await page.locator('#userName').fill('pagadeesh S')
  await page.locator('#input[type="email"]').fill('pragadeesh18pragi@gmail.com')
  await page.locator('[placeholder="current Address"]').fill(`4,ramani nagar,kolathur,chennai-600095`)
  await page.locator('#permanentAddress').fill(`h`)
  await page.locator('#submit').click()
  await page.mouse.wheel(0,500);
  await page.screenshot({path:'./screenshot1.png'})
  await page.waitForTimeout(50000);
})