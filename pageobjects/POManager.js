
const { LoginPage } =require('../pageobjects/LoginPage.js');
const { DashboardPage } =require('../pageobjects/DashboardPage.js');
const { CartPage } =require('../pageobjects/CartPage.js');
const { CheckoutPage } =require( '../pageobjects/CheckoutPage.js');
const { ThankyouPage } =require('../pageobjects/ThankyouPage.js');
const { orderPage } =require( '../pageobjects/orderPage.js');
class POManager {

    //in this pom page we can pass all cretaed objects for pages like loginpage,dshborad page,
    //orderpage,thnkupg,cartpg

    constructor(page) {

        this.page=page
        this.loginpg = new LoginPage(page)
        this.dashboardpg = new DashboardPage(page)
        this.cartpagepg = new CartPage(page)
        this.checkoutpg = new CheckoutPage(page)
        this.thankyoupg = new ThankyouPage(page)
        this.orderpg = new orderPage(page)
    }

    getLoginPage() {

        return this.loginpg
    }

    getDashboardPage() {
        return this.dashboardpg
    }

    getCartPage() {
        return this.cartpagepg
    }

    getCheckoutPage() {
        return this.checkoutpg
    }

    getThankyouPage() {
        return this.thankyoupg
    }

    getorderPage() {
        return this.orderpg
    }
}

module.exports = { POManager }