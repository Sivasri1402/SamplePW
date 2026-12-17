import { test } from '@playwright/test'
import { ctest } from '../utils/fixtures.js'


const fakeorderresp = { data: [], message: "No Orders" }

ctest('mockrespoforder', async ({ authenticatedPage }) => {

    //mock resp

    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",

        async route => {

            const orderresp = await route.fetch();
            await route.fulfill({ orderresp, json: fakeorderresp })
        }
    );
    await authenticatedPage.locator(".btn-custom[routerlink='/dashboard/myorders']").click()
    await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")

    console.log(await authenticatedPage.locator(".mt-4").textContent())




})

//npx playwright test networkmockresp.spec.js
//browser send req--api send req--api send real resp--browser rendor mock resp
//fetch used for to get exact api resp
//fulfill used to modify the exact resp with fake resp