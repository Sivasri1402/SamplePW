const { expect } = require('@playwright/test');
class CheckoutPage {

    constructor(page) {

        this.page = page
        this.titlelist = page.locator(".title")
        this.cvv = page.locator("//div[@class='payment__cc']//div[2]//input[1]")
        this.name = page.locator("//div[@class='payment__cc']//div[3]//input")
        this.coupon = page.locator("//div[@class='payment__cc']//div[4]//input")
        this.couponbtn = page.locator("//button[text()='Apply Coupon']")
        this.country = page.getByPlaceholder("Select Country")
        this.placeorder=page.locator("//a[text()='Place Order ']")



    }

    async placeOrderFunction(username) {

        const li = await this.titlelist.first().waitFor()
        await this.cvv.fill("123")
        await this.name.fill("siva")
        await this.coupon.fill("rahulshetty")
        await this.couponbtn.click()

        await expect(await this.page.locator(".user__name [type='text']").first()).toHaveText(username)

        await this.country.click()
        await this.country.pressSequentially("ind", { delay: 150 })
        const result = await this.page.locator(".ta-results")
        await result.first().waitFor()
        let cnt = await result.locator("button").count()

        console.log(cnt)

        for (let i = 0; i < cnt; i++) {
            const n = await result.locator("button").nth(i).textContent()

            if (n === " India") {
                await result.locator("button").nth(i).click()
                break
            }
        }

        await this.placeorder.click()


    }
}

module.exports={CheckoutPage}


