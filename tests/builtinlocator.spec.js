import { test, expect } from '@playwright/test'
//test.describe.configure({mode:'parallel'})
test.describe.configure({mode:"serial"})
test('@web label', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/")

    await page.getByLabel("Check me out if you Love IceCreams!").click()
    await page.getByLabel("Employed").click()
    await page.getByLabel("Gender").selectOption("Female")
    await page.getByPlaceholder("Password").fill("siva123")
    await page.getByRole("button", { name: 'Submit' }).click()
    await page.getByText("Success! The Form has been submitted successfully!").isVisible()

    //step level assertion timeout 
    await expect(await page.getByText("Success! The Form has been submitted successfully!")).toBeVisible({ timeout: 10_000 })
    await page.getByRole("link", { name: 'Shop' }).click()
    await page.locator("app-card").filter({ hasText: 'Nokia Edge' }).getByRole("button", { name: 'Add' }).click()
    await page.locator("app-card").filter({ hasText: 'Blackberry' }).getByRole("button", { name: 'Add' }).click()

    const a = await page.locator(".collapse a").textContent()
    console.log(a)
    await expect(page.locator(".collapse a")).toHaveText(a)
    console.log("success")

    await page.waitForTimeout(5000)

})

test('timeout', async ({ page }) => {

    test.setTimeout(60000)//test timeout for particular testlevel
    page.setDefaultTimeout(8000)//action timeout at test level
    //action time out depends on test time out

    const slowexpect = expect.configure({ timeout: 9000 })//expect timeout at test level
    //particular expect within test

    await page.goto("https://rahulshettyacademy.com/angularpractice/")

    await page.getByText("Success! The Form has been submitted successfully!").isVisible()

    //global level assertion timeout  within test
    await slowexpect(await page.getByText("Success! The Form has been submitted successfully!")).toBeVisible()
    await page.getByRole("link", { name: 'Shop' }).click({timeout:10_000})//action step level
     console.log(await page.getByText("Shop Name").isVisible())
    //wherever i need timeout for assertion i used it like globally within test
    await slowexpect(await page.locator("h1")).toHaveText("Shop Name")

    await expect()



})

//step--test--global
//action,navigation,test,expect(assertion)