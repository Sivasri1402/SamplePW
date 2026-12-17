import { test, request, expect } from '@playwright/test'

const loginpayload = { userEmail: "sivagowthi@gmail.com", userPassword: "Abcd@123456" }
const orderpayload = { orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }] }
let logintoken;
let orderid;
//beforeall --run before each test
test('@API@web  apilogin', async ({ }) => {
    const apicontext = await request.newContext()
    const loginresponse = await apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: loginpayload
        })

    const loginresponsejson = await loginresponse.json()
    logintoken = loginresponsejson.token
    console.log(logintoken)
    console.log(loginresponsejson)
    await expect(await loginresponse.ok()).toBeTruthy()
    await expect(await loginresponse.status()).toBe(200)
    //create order by using api 
    const orderresponse = await apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data: orderpayload,

            headers: {
                'Authorization': logintoken,
                'Content-Type': 'application/json'
            }
        }
    )
    const orderresponsejson = await orderresponse.json()
    console.log(orderresponsejson)
    orderid = orderresponsejson.orders[0]
    console.log(orderid)
    await expect(orderresponse.ok()).toBeTruthy()
    await expect(await orderresponse.status()).toBe(201)
})

test('place the order', async ({ page }) => {
    page.addInitScript(value => { window.localStorage.setItem('token', value) }, logintoken)
    await page.goto("https://rahulshettyacademy.com/client");
    //await page.locator("#userEmail").fill("sivaaagowtham6166@gmail.com")
    //await page.locator("#userPassword").fill("Abcd@123456166")
    //await page.locator("#login").click();
    const email = "sivagowthi@gmail.com"
    const selectprod = "iphone 13 pro"
    await page.waitForLoadState("networkidle")
    await page.locator(".btn-custom[routerlink='/dashboard/myorders']").click()
    await page.locator("tbody").first().waitFor()
    const rows = await page.locator("tbody tr");
    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (orderid.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderid.includes(orderIdDetails)).toBeTruthy();
    await page.waitForTimeout(5000)
})


