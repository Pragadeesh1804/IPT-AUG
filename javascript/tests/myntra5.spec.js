import { test } from '@playwright/test';

test('print the minimum price of the product', async ({ page }) => {
    await page.goto("https://www.myntra.com")
    await page.locator('//a[@style="border-bottom-color:#f26a10;"]').hover();
    await page.locator('//a[@data-reactid="345"]').click();
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(5000);
   
     let price = await page.locator("//li[@class='product-base']/descendant::div[@class='product-price']/span[span[@class='product-discountedPrice'] or text() and not (@class)]").allTextContents(); 
      let numprice = price
        .map(product => Number(product.match(/\d+/)?.[0]))

      let minprice = Math.min(...numprice);

    async function getProductname (minprice){
           let productname = await page.locator(`//li[@class="product-base"]/descendant::div[@class="product-price"]/span[span[@class="product-discountedPrice" and contains(., ${minprice})] or (contains(., "${minprice}") and not(@class))]/ancestor::li/descendant::h3`).allTextContents()
           return productname;
    }
    
      const Product_name = await getProductname(minprice);
      
      console.log("Minimum price is:", minprice);
      console.log("Product name is:", Product_name[0]?.trim());

})