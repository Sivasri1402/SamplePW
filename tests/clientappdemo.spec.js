const { test } = require('@playwright/test')


test('registerandlogin', async ({ page }) => {


    await page.goto("https://rahulshettyacademy.com/client");

 await page.locator("//a[text()='Register']").click();
    await page.locator("#firstName").fill("Siva")
    await page.getByPlaceholder("Last Name").fill("Gowtham");
    await page.locator("[type='email']").fill("sivaaagowtham6166@gmail.com")
    await page.locator("#userMobile").fill("9876543000")
    await page.locator("#userPassword").fill("Abcd@123456166")
    await page.locator("#confirmPassword").fill("Abcd@123456166")
    await page.locator("[type='checkbox']").click();
    await page.locator("[value='Register']").click();

    await page.locator("//button[text()='Login']").click();
    
    await page.locator("#userEmail").fill("sivaaagowtham6166@gmail.com")
    await page.locator("#userPassword").fill("Abcd@123456166")
    await page.locator("#login").click();

    const prod=await page.locator("//div[@class='card-body']//b")
    console.log(await prod.first().textContent());

    await page.waitForLoadState("networkidle")
    console.log(await prod.allTextContents());

    await page.locator("//div[@class='card-body']//b").first().waitFor()
    console.log(await prod.allTextContents())

    await page.waitForTimeout(5000)

})

//npx playwright test tests/clientappdemo.spec.js
