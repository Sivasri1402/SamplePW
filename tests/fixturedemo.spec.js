//login application/cretaeorder/verify the order prsent in mybooking history or not

const { test, expect } = require('@playwright/test')
const { ctest } = require('../utils/fixtures.js')

ctest('login', async ({ authenticatedPage, createOrder,testDataOrder }) => {

    console.log(await authenticatedPage.url())
    await authenticatedPage.goto("https://rahulshettyacademy.com/client")
    await authenticatedPage.locator(".btn-custom[routerlink='/dashboard/myorders']").click()
    await authenticatedPage.locator("tbody").first().waitFor()
    await expect(authenticatedPage.getByText(createOrder.orderid)).toBeVisible()
    console.log(testDataOrder.ProdName)



})


//npx playwright test fixturedemo.spec.js