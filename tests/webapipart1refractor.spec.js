import { test, request, expect } from '@playwright/test'
import { ctest } from '../utils/fixtures.js';


ctest('place the order', async ({ page, createOrder }) => {
    page.addInitScript(value => { window.localStorage.setItem('token', value) },
        createOrder.logintoken)
    await page.goto("https://rahulshettyacademy.com/client");

    await page.waitForLoadState("networkidle")
    await page.locator(".btn-custom[routerlink='/dashboard/myorders']").click()
    await page.locator("tbody").first().waitFor()
    await page.locator("tbody tr").filter({ hasText: createOrder.orderid }).getByRole("button", { name: "View" }).click()

    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(createOrder.orderid.includes(orderIdDetails)).toBeTruthy();
    await page.waitForTimeout(5000)
})


//npx playwright test webapipart1refractor.spec.js