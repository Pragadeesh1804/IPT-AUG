import{test} from'@playwright/test';

test ('myntra',async({page})=>{
      await page.goto('https://www.myntra.com/boy-tshirts');
      const text=await page.locator('//div[@class="product-productMetaInfo"]/descendant::h4[@class="product-product"]').allTextContents();
      let tshirt=await page.locator('//li[@class="product-base"]/descendant::div[@class="product-price"]/span[span[@class="product-discountedPrice"] or text() and not (@class)]').allTextContents();
     let amount= tshirt.map(product=>Number(product.match(/\d+/g)[0]));
    console.log(amount);
     let min = Math.min(...amount);
   
   console.log(min);
   let index = amount.indexOf(min);
    console.log(text);
    console.log("Minimum Price:", min);
    console.log("Product Name:", text[index]);
})