const { test } = require('@playwright/test')

test('register', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client");
/*
    await page.locator("//a[text()='Register']").click();
    await page.locator("#firstName").fill("Siva")
    await page.getByPlaceholder("Last Name").fill("Gowtham");
    await page.locator("[type='email']").fill("sivaaagowtham61@gmail.com")
    await page.locator("#userMobile").fill("9876543000")
    await page.locator("#userPassword").fill("Abcd@1234561")
    await page.locator("#confirmPassword").fill("Abcd@1234561")
    await page.locator("[type='checkbox']").click();
    await page.locator("[value='Register']").click();

    await page.locator("//button[text()='Login']").click();
*/
    //login 

    await page.locator("#userEmail").fill("sivaaagowtham61@gmail.com")
    await page.locator("#userPassword").fill("Abcd@1234561")
    await page.locator("#login").click();


    //print product


   // console.log(await page.locator("//div[@class='card-body']//b").first().textContent());

   //dynamically wait for element
    //await page.waitForLoadState("networkidle");
    await page.locator("//div[@class='card-body']//b").first().waitFor();
    console.log(await page.locator("//div[@class='card-body']//b").allTextContents());
    await page.waitForTimeout(4000)
})

//npx playwright test tests/demo1.spec.js