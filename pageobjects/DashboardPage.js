class DashboardPage {



    constructor(page) {

        this.page = page

        this.prodlist = page.locator(".card-body")
        this.productText = page.locator(".card-body b")
        this.cart = page.locator("[routerlink='/dashboard/cart']")

    }

    async addProductFunction(selectprod) {
        console.log("890")
        let status = false
        await this.page.waitForLoadState("networkidle");
        await this.productText.first().waitFor();
        let count = await this.prodlist.count()
        console.log(count)

        for (let i = 0; i < count; i++) {

            const prodname = await this.prodlist.nth(i).locator("b").textContent()
            console.log(prodname)
            if (prodname === selectprod) {
                await this.prodlist.nth(i).locator("text= Add To Cart").click()
                status = true
                break
            }
        }

    }

    async navigateToCartFunction() {

        await this.cart.click()
        
    }



}

module.exports = { DashboardPage }