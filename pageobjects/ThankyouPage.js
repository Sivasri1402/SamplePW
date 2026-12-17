const { expect } = require('@playwright/test');
class ThankyouPage {

    constructor(page) {
        this.page = page
        this.producttext = page.locator(".hero-primary")
        this.productorderid = page.locator(".em-spacer-1 .ng-star-inserted")
        this.order = page.locator(".btn-custom[routerlink='/dashboard/myorders']")
    }

    async orderConfrmFunction() {
        const confirm = await this.producttext.textContent()
        console.log(confirm)

        await expect(this.producttext).toHaveText(" Thankyou for the order. ")

        const oid = await this.productorderid.first().textContent()
        console.log(oid)
        return oid
    }
    async navigateToOrderPage() {

        await this.order.click()

    }

}

module.exports = { ThankyouPage }