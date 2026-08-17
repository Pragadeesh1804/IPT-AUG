import {test} from "@playwright/test";

test('demo_site',async({page}) => {
    
  await page.goto('https://demoqa.com/text-box')
  await page.locator('#userName').fill('pagadeesh S')
  await page.locator('input[type="email"]').fill('pragadeesh18pragi@gmail.com')
  await page.locator('[placeholder="current Address"]').fill(`4,ramani nagar,kolathur,chennai-600095`)
  await page.locator('#permanentAddress').fill(`11/1540 kujiliyam kulam north eda street karanathai thanjavur-613002`)
  await page.locator('#submit').click()
  await page.mouse.wheel(0,500);
  await page.screenshot({path:'./screenshot1.png'})
  await page.waitForTimeout(50000);
})


