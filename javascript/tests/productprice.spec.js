// // import{test} from'@playwright/test';

// // test ('myntra',async({page})=>{
// //     await page.goto('https://www.myntra.com/boy-tshirts');
// //     const text=await page.locator('//div[@class="product-productMetaInfo"]/descendant::h4[@class="product-product"]').allTextContents();
// //     let tshirt=await page.locator('//li[@class="product-base"]/descendant::div[@class="product-price"]/span[span[@class="product-discountedPrice"] or text() and not (@class)]').allTextContents();
// //     let amount= tshirt.map(product=>Number(product.match(/\d+/g)[0]));
// //     console.log(amount);
// //     let min = Math.min(...amount);
// //     console.log(min);
// //     let index = amount.indexOf(min);
// //     console.log(text);
// //     console.log("Minimum Price:", min);
// //     console.log("Product Name:", text[index]);
// // })





// import { test } from '@playwright/test';

// test('myntra', async ({ page }) => {
//   await page.goto('https://www.myntra.com/boy-tshirts');
//   await page.waitForSelector('li.product-base',{waitForTimeout : 15000});
//   await page.waitForTimeout(2000);

//   const priceElements = await page.locator('//li[@class="product-base"]/descendant::div[@class="product-price"]/span[span[@class="product-discountedPrice"] or text() and not(@class)]').allTextContents();
//   const amounts = priceElements.map(p => Number(p.replace(/,/g, '').match(/\d+/)?.[0] ?? 0));
//   const min = Math.min(...amounts);
//   const index = amounts.indexOf(min);
//   const productName = await page.locator(`//li[@class="product-base"]/descendant::div[@class="product-price"]/span[span[@class="product-discountedPrice" and text()="${min}"] or (text()="${min}" and not(@class))]/ancestor::div[@class="product-productMetaInfo"]/ancestor::li/descendant::h4[@class="product-product"]`).first().textContent();
//   console.log('\n===== All Prices =====');
//   amounts.forEach((price, i) => console.log(`${i + 1}. Rs.${price}`));
//   console.log('\n===== Cheapest Product =====');
//   console.log(`Price : Rs.${min}`);
//   console.log(`Name  : ${productName?.trim()}`);

// });






// import { test } from '@playwright/test';

// test('myntra', async ({ page }) => {
//   await page.goto('https://www.myntra.com/boy-tshirts');
//   await page.waitForSelector('li.product-base', { timeout: 15000 });
//   await page.waitForTimeout(2000);
  
//   const priceElements = await page.locator('//li[@class="product-base"]/descendant::div[@class="product-price"]/span[span[@class="product-discountedPrice"] or text() and not(@class)]').allTextContents();
//   const amounts = priceElements.map(p => Number(p.replace(/,/g, '').match(/\d+/)?.[0] ?? 0));
//   const min = Math.min(...amounts);
//   const index = amounts.indexOf(min);

//   const productName = await page.locator('//li[@class="product-base"]//h3').nth(index).textContent();
 
//   console.log('\n All Prices');
//   amounts.forEach((price, i) => console.log(`${i + 1}. Rs.${price}`));

//   console.log('\n Cheapest Product');
//   console.log(`Price: Rs.${min}`);
//   console.log(`Name: ${productName?.trim()}`);
// });


import { test } from '@playwright/test';

test('myntra - find cheapest boy t-shirt', async ({ page }) => {
  await page.goto('https://www.myntra.com/boy-tshirts');
  await page.waitForSelector('li.product-base', { timeout: 15000 });
  await page.waitForTimeout(2000);

  const productItems = await page.locator('li.product-base').all();

  const products = [];

  for (const item of productItems) {
    // Get product name
    const nameEl = item.locator('h3.product-brand');
    const name = (await nameEl.count()) > 0 ? await nameEl.textContent() : 'Unknown';

    // Get discounted price if available, else original price
    const discountedEl = item.locator('.product-discountedPrice');
    const originalEl = item.locator('.product-price');

    let priceText = '';

    if ((await discountedEl.count()) > 0) {
      priceText = await discountedEl.textContent();
    } else if ((await originalEl.count()) > 0) {
      priceText = await originalEl.textContent();
    }

    // Extract numeric price
    const match = priceText?.replace(/,/g, '').match(/\d+/);
    const price = match ? Number(match[0]) : Infinity;

    products.push({ name: name?.trim(), price });
  }

  // Print all prices using for loop
  console.log('\nAll Products & Prices:');
  for (let i = 0; i < products.length; i++) {
    console.log(`${i + 1}. ${products[i].name} — Rs.${products[i].price}`);
  }

  // Find cheapest product
  let cheapest = products[0];
  for (let i = 1; i < products.length; i++) {
    if (products[i].price < cheapest.price) {
      cheapest = products[i];
    }
  }

  console.log('\n Cheapest Product:');
  console.log(`   Name  : ${cheapest.name}`);
  console.log(`   Price : Rs.${cheapest.price}`);
});