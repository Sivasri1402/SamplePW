const { test, expect } = require('@playwright/test')
let webcontext
test.beforeAll('login', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("sivaaagowtham6166@gmail.com")
    await page.locator("#userPassword").fill("Abcd@123456166")
    await page.locator("#login").click();
    await page.waitForLoadState("networkidle")

    await context.storageState({ path: 'state.json' })
    webcontext = await browser.newContext({ storageState: 'state.json' })


})


test('@API prodtitle', async ({ }) => {


    const page = await webcontext.newPage()

    const email = "sivaaagowtham6166@gmail.com"
    const selectprod = "iphone 13 pro"
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator(".card-body b").first().waitFor()
    const title = await page.locator(".card-body b").allTextContents();

    console.log(title+"**********8")


})

test('place the order', async ({ }) => {


    const page = await webcontext.newPage()

    const email = "sivaaagowtham6166@gmail.com"
    const selectprod = "iphone 13 pro"
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator(".card-body b").first().waitFor()
    const prodlist = await page.locator(".card-body")
    let status = false
    let count = await prodlist.count()
    console.log(count)

    for (let i = 0; i < count; i++) {

        const prodname = await prodlist.nth(i).locator("b").textContent()
        console.log(prodname)
        if (prodname === selectprod) {
            await prodlist.nth(i).locator("text= Add To Cart").click()
            status = true
            break
        }
    }

    await page.locator("[routerlink='/dashboard/cart']").click()

    await page.locator("div li").first().waitFor()
    const bool = await page.locator("h3:has-text('iphone 13 pro')").isVisible()
    await expect(bool).toBeTruthy()

    await page.locator("//button[text()='Checkout']").click()

    const li = await page.locator(".title").first().waitFor()
    await page.locator("//div[@class='payment__cc']//div[2]//input[1]").fill("123")
    await page.locator("//div[@class='payment__cc']//div[3]//input").fill("siva")
    await page.locator("//div[@class='payment__cc']//div[4]//input").fill("rahulshetty")
    await page.locator("//button[text()='Apply Coupon']").click()

    expect(await page.locator(".user__name [type='text']").first()).toHaveText(email)

    await page.getByPlaceholder("Select Country").click()
    await page.getByPlaceholder("Select Country").pressSequentially("ind", { delay: 150 })



    const result = await page.locator(".ta-results")
    await result.first().waitFor()
    let cnt = await result.locator("button").count()

    console.log(cnt)

    for (let i = 0; i < count; i++) {
        const n = await result.locator("button").nth(i).textContent()

        if (n === " India") {
            await result.locator("button").nth(i).click()
            break
        }
    }

    await page.locator("//a[text()='Place Order ']").click()
    const confirm = await page.locator(".hero-primary").textContent()
    console.log(confirm)

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")

    const oid = await page.locator(".em-spacer-1 .ng-star-inserted").first().textContent()
    console.log(oid)

    await page.locator(".btn-custom[routerlink='/dashboard/myorders']").click()

    await page.locator("tbody").first().waitFor()

    const rows = await page.locator("tbody tr");


    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (oid.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(oid.includes(orderIdDetails)).toBeTruthy();

    /*
  await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 }) 
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }

*/
    // await page.pause()

    await page.waitForTimeout(5000)
})


