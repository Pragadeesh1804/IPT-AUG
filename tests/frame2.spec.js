import { test } from "@playwright/test";

test("nested frame", async ({ page }) => {
  await page.goto("https://www.hyrtutorials.com/p/frames-practice.html");
  let frame2 = await page.frameLocator("#frm2");
  await frame2.locator("#firstName").fill("pragadeesh");
  await frame2.locator("#lastName").fill("senthil");
  await frame2.locator("#malerb").check();
  await frame2.locator("#englishchbx").check();
  await frame2.locator("#enchchbx").check();
  await frame2.locator("#email").fill("pragadeesh18pragi@gmail.com");
  await page.screenshot({ path: "/screenshot/nest_png", fullPage: true });
  await page.waitForTimeout(4000);
});
