const { Given, When, Then } =require('@cucumber/cucumber')
const {POManager} =require('../../pageobjects/POManager')
const { expect} =require( '@playwright/test')
const playwright=require('@playwright/test')
//by deafult cuucmber take 5sec to complete one func so here 1st step take more time so we pass timeout

Given('logiin ecom application with {string} and {string}', {timeout:100*1000},async function (username, password) {

    const browser = await playwright.chromium.launch({headless:false})
    const context = await browser.newContext()
    const page = await context.newPage()
    this.pomanage = new POManager(page)
    const loginpg = this.pomanage.getLoginPage()
    await loginpg.goTo()
    // await loginpg.loginFunction(dataset.username, dataset.password)
    await loginpg.loginFunction(username, password)


})

When('seleect the {string} and add to the cart', async function (selectprod) {
 const dashboardpg = this.pomanage.getDashboardPage()
    //await dashboardpg.addProductFunction(dataset.selectprod)
    await dashboardpg.addProductFunction(selectprod)
    await dashboardpg.navigateToCartFunction()

})
Then('veriiefy the selected {string} displayed and checkout', async function (selectprod) {
const cartpagepg = this.pomanage.getCartPage()
    await cartpagepg.cartPageFunction(selectprod)
    await cartpagepg.NavigateToChechOut()

})

When('enteer the details and place the order after verify {string}', {timeout:100*1000},async function (username) {

    const checkoutpg = this.pomanage.getCheckoutPage()
    //await checkoutpg.placeOrderFunction(dataset.username)
    await checkoutpg.placeOrderFunction(username)

})
Then('verie fy the order displayed with selected {string} in Order', async function (selectprod) {

    const thankyoupg = this.pomanage.getThankyouPage()
    await thankyoupg.orderConfrmFunction()
    const oid = await thankyoupg.orderConfrmFunction()
    await thankyoupg.navigateToOrderPage()


    const orderpg = this.pomanage.getorderPage()
    await orderpg.orderdetailfunction(oid)

})