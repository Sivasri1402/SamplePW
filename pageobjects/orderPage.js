const { expect } = require('@playwright/test');
const { ThankyouPage } = require('./ThankyouPage.js');

class orderPage {

    constructor(page) {
        this.page = page
        this.orderrow = page.locator("tbody tr")
        this.orderiddet = page.locator(".col-text")
    }


    async orderdetailfunction(oid) {

       
        await this.page.locator("tbody").first().waitFor()

        const rows = await this.orderrow;


        for (let i = 0; i < await rows.count(); ++i) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (oid.includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }
        const orderIdDetails = await this.orderiddet.textContent();
        expect(oid.includes(orderIdDetails)).toBeTruthy();



    }
}

module.exports={orderPage}