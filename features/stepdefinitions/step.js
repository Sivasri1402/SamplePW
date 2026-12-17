const { Given, When, Then } = require('@cucumber/cucumber')
const { POManager } = require('../../pageobjects/POManager')
const { expect } = require('@playwright/test')
const playwright = require('@playwright/test')
//by deafult cuucmber take 5sec to complete one func so here 1st step take more time so we pass timeout

Given('login ecom application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
    this.pomanage = new POManager(this.page)

    const loginpg = this.pomanage.getLoginPage()
    await loginpg.goTo()
    // await loginpg.loginFunction(dataset.username, dataset.password)
    await loginpg.loginFunction(username, password)


})

When('select the {string} and add to the cart', async function (selectprod) {
    const dashboardpg = this.pomanage.getDashboardPage()
    //await dashboardpg.addProductFunction(dataset.selectprod)
    await dashboardpg.addProductFunction(selectprod)
    await dashboardpg.navigateToCartFunction()

})
Then('verify the selected {string} displayed and checkout', async function (selectprod) {
    const cartpagepg = this.pomanage.getCartPage()
    await cartpagepg.cartPageFunction(selectprod)
    await cartpagepg.NavigateToChechOut()

})
//sample
When('enter the details and place the order after verify {string}', { timeout: 100 * 1000 }, async function (username) {

    const checkoutpg = this.pomanage.getCheckoutPage()
    //await checkoutpg.placeOrderFunction(dataset.username)
    await checkoutpg.placeOrderFunction(username)

})
Then('verify the order displayed with selected {string} in Order', async function (selectprod) {

    const thankyoupg = this.pomanage.getThankyouPage()
    await thankyoupg.orderConfrmFunction()
    const oid = await thankyoupg.orderConfrmFunction()
    await thankyoupg.navigateToOrderPage()


    const orderpg = this.pomanage.getorderPage()
    await orderpg.orderdetailfunction(oid)

})
Given('login ecom1 application with {string} and {string}', async function (usname, pwd) {

    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await this.page.locator("#username").type(usname);
    await this.page.locator("//input[@type='password']").fill(pwd);
    await this.page.locator("//input[@type='checkbox']").click();
    await this.page.locator('[value="Sign In"]').click();
})
Then('verify error message displayed', async function () {

    const errortext = await this.page.locator("[style*='block']").textContent();
    console.log(errortext)
    await expect(this.page.locator("[style*='block']")).toContainText("Incorrect")


})
