import { test } from "@playwright/test";

test("myntra xpath task", async ({ page }) => {
  await page.goto("https://www.myntra.com/boy-tshirts");

  const products = page.locator(
    "//li[@class='product-base']//div[@class='product-price']/span[span[@class='product-discountedPrice'] or (text() and not(@class))]",
  );
  const productCount = await products.count();
  console.log("Product count:", productCount);
  const prices = await products.allTextContents();

  let minPrice = Number.MAX_VALUE;

  for (const eachPrice of prices) {
    const amount = parseInt(
      eachPrice.replace(/,/g, "").match(/\d+/)?.[0] ?? "0",
    );
    if (amount < minPrice) {
      minPrice = amount;
    }
  }

  console.log("Minimum Price:", minPrice);
  const productName = await page
    .locator(
      `//li[@class='product-base'][descendant::span[contains(.,'${minPrice}')]]//h4[@class='product-product']`,
    )
    .first()
    .textContent();
  console.log(`Name  : ${productName?.trim()}`);
  console.log(`Price : Rs.${minPrice}`);
});
