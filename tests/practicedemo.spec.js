import { expect, test } from '@playwright/test'

test('login', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

    await page.locator("#username").fill("rahulshetty")
    await page.locator("[name='password']").fill("Learning@830$3mK2")
    await page.locator("[value='Sign In']").click()

    const errmsg = await page.locator("[style*='block']").textContent()
    console.log(errmsg)
    // await expect(errmsg).toContain('Incorrect')
    await expect(page.locator("[style*='block']")).toContainText('Incorrect')
    await page.locator("#username").fill("rahulshettyacademy")
    await page.locator("[value='Sign In']").click()

    const prodtile = await page.locator("//div[@class='card-body']//a")
    console.log(await prodtile.first().textContent());
    console.log(await prodtile.last().textContent())
    console.log(await prodtile.nth(1).textContent())
    console.log(await prodtile.nth(2).textContent());


    console.log("*************")

    const titles = await page.$$("//div[@class='card-body']//a")

    for (let title of titles) {
        const name =await title.textContent()
        console.log(name)
    }

    console.log("*************")

    console.log(await prodtile.allTextContents());





    await page.waitForTimeout(5000)



})

//npx playwright test practicedemo.spec.js