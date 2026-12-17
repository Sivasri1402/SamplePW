const { test, expect }=require('@playwright/test')
const { POManager } =require('../pageobjects/POManager.js')

import{customtest} from '../utils/test-basefixture.js'


const dataset = JSON.parse(JSON.stringify(require('../utils/testdata.json')))
//json to string then convert string to javascript object(by using parse)

for(const data of dataset){
    //we use for loop cause we have 2 set of data so we need to replace datset as data
test(`@web place the order for ${data.selectprod}`, async ({ page }) => {


    const pomanage = new POManager(page)
    const loginpg = pomanage.getLoginPage()
    await loginpg.goTo()
    // await loginpg.loginFunction(dataset.username, dataset.password)
    await loginpg.loginFunction(data.username, data.password)

    const dashboardpg = pomanage.getDashboardPage()
    //await dashboardpg.addProductFunction(dataset.selectprod)
    await dashboardpg.addProductFunction(data.selectprod)
    await dashboardpg.navigateToCartFunction()

    const cartpagepg = pomanage.getCartPage()
    await cartpagepg.cartPageFunction(data.selectprod)
    await cartpagepg.NavigateToChechOut()

    const checkoutpg = pomanage.getCheckoutPage()
    //await checkoutpg.placeOrderFunction(dataset.username)
    await checkoutpg.placeOrderFunction(data.username)


    const thankyoupg = pomanage.getThankyouPage()
    await thankyoupg.orderConfrmFunction()
    const oid = await thankyoupg.orderConfrmFunction()
    await thankyoupg.navigateToOrderPage()


    const orderpg = pomanage.getorderPage()
    await orderpg.orderdetailfunction(oid)





    // await page.pause()

    await page.waitForTimeout(5000)
})

}


customtest(`place the order `, async ({ page ,testdata1}) => {


    const pomanage = new POManager(page)
    const loginpg = pomanage.getLoginPage()
    await loginpg.goTo()
    // await loginpg.loginFunction(dataset.username, dataset.password)
    await loginpg.loginFunction(testdata1.username, testdata1.password)

    const dashboardpg = pomanage.getDashboardPage()
    //await dashboardpg.addProductFunction(dataset.selectprod)
    await dashboardpg.addProductFunction(testdata1.selectprod)
    await dashboardpg.navigateToCartFunction()

    const cartpagepg = pomanage.getCartPage()
    await cartpagepg.cartPageFunction(testdata1.selectprod)
    await cartpagepg.NavigateToChechOut()

    const checkoutpg = pomanage.getCheckoutPage()
    //await checkoutpg.placeOrderFunction(dataset.username)
    await checkoutpg.placeOrderFunction(testdata1.username)


    const thankyoupg = pomanage.getThankyouPage()
    await thankyoupg.orderConfrmFunction()
    const oid = await thankyoupg.orderConfrmFunction()
    await thankyoupg.navigateToOrderPage()


    const orderpg = pomanage.getorderPage()
    await orderpg.orderdetailfunction(oid)





    // await page.pause()

    await page.waitForTimeout(5000)
})


