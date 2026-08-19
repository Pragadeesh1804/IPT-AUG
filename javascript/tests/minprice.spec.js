import{test} from "@playwright/test";

test("Min_price", async({page}) =>{
    await page.goto("https://www.myntra.com/boy-tshirts");
    // let Price_list = await page.locator("//span[@class='product-discountedPrice']").allTextContents();
    let price = await page.locator("//div[@class='product-price']").allTextContents();
    console.log(price);
    let net_price = price.map(price =>
    Number(price.match(/Rs\.\s*(\d+)/)[1])
    );

    console.log("pragadeesh")
    console.log(net_price);
    let Min_price = net_price.sort((a, b) => a - b);
    let Minimum_price = ("Minimum Price among all the products is Rs." + " " + Min_price[0]);
    console.log(Minimum_price);
})