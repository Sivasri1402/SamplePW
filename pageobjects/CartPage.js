const { expect } = require('@playwright/test');
class CartPage {


    constructor(page) {

        this.page = page
        this.proddetail = page.locator("div li")
        this.checkout = page.locator("//button[text()='Checkout']")

    }


    async cartPageFunction(selectprod) {

        await this.proddetail.first().waitFor()
        const bool = await this.page.locator(`h3:has-text("${selectprod}")`).isVisible()
        await expect(bool).toBeTruthy()


    }

    async NavigateToChechOut() {

        await this.checkout.click()


    }
}

module.exports={CartPage}


