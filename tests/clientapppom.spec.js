const { test, expect } = require('@playwright/test')
const { LoginPage } =require( '../pageobjects/LoginPage.js')
const { DashboardPage } =require( '../pageobjects/DashboardPage.js')
const { CartPage } =require( '../pageobjects/CartPage.js')
const { CheckoutPage } =require( '../pageobjects/CheckoutPage.js')
const { ThankyouPage } =require( '../pageobjects/ThankyouPage.js')
const { orderPage } =require( '../pageobjects/orderPage.js')

test('place the order', async ({ page }) => {


    //page.addInitScript(value =>{window.localStorage.setItem('token',value)},logintoken)

    const username = "sivaaagowtham6166@gmail.com"
    const password = "Abcd@123456166"
    const selectprod = "iphone 13 pro"
    const prodlist = await page.locator(".card-body")
    const loginpg = new LoginPage(page)
    await loginpg.goTo()
    await loginpg.loginFunction(username, password)

    const dashboardpg = new DashboardPage(page)
    await dashboardpg.addProductFunction(selectprod)
    await dashboardpg.navigateToCartFunction()

    const cartpagepg = new CartPage(page)
    await cartpagepg.cartPageFunction(selectprod)
    await cartpagepg.NavigateToChechOut()

    const checkoutpg = new CheckoutPage(page)
    await checkoutpg.placeOrderFunction(username)

    const thankyoupg = new ThankyouPage(page)
    await thankyoupg.orderConfrmFunction()
    const oid = await thankyoupg.orderConfrmFunction()
    await thankyoupg.navigateToOrderPage()


    const orderpg = new orderPage(page)
    await orderpg.orderdetailfunction(oid)





    // await page.pause()

    await page.waitForTimeout(5000)
})


