import { test,expect } from '@playwright/test'
//fakeorder id==6b1ff90ee8731b3270d870a7
//https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b1fefa4e8731b3270d857b1
test('server mock', async ({ page }) => {


    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("sivaaagowtham6166@gmail.com")
    await page.locator("#userPassword").fill("Abcd@123456166")
    await page.locator("#login").click(); await page.waitForLoadState("networkidle")
    await page.locator(".btn-custom[routerlink='/dashboard/myorders']").click()
    await page.locator("tbody").first().waitFor()


    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        async route => {
            await route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b200ebbe8731b3270d8ace9" })
        }
    )
    await page.locator("button:has-Text('View')").first().click();

    await expect(page.getByText("You are not authorize to view this order")).toBeVisible()


})
//securityy test formbidden not authorix=zed