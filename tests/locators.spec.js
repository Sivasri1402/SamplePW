import { expect, test } from '@playwright/test'

test('test1', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("#username").type("rahulshetty");
    await page.locator("//input[@type='password']").fill("Learning@830$3mK2");
    await page.locator("//input[@type='checkbox']").click();
    await page.locator('[value="Sign In"]').click();
    //wait for error to visible and extract text
    const errortext = await page.locator("[style*='block']").textContent();
    console.log(errortext)
    //to check text is same or not assertions
    await expect(page.locator("[style*='block']")).toContainText("Incorrect")
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator('[value="Sign In"]').click();

    //console.log(await page.locator(".card-body a").first().textContent());
    /*    console.log(await page.locator(".card-body a").last().textContent());
    
        console.log(await page.locator(".card-body a").nth(1).textContent());
        console.log(await page.locator(".card-body a").nth(2).textContent());
    
    
        const elements = await page.$$("//div[@class='card-body']//a")
    
        for (let ele of elements) {
            const eles = await ele.textContent();
            console.log(eles)
        }
    */

    console.log("******************* All titles")
    //console.log(await page.locator(".card-body a").first().textContent());
await page.locator(".card-body a").first().waitFor()
    console.log(await page.locator(".card-body a").allTextContents());
    await page.waitForTimeout(4000);
})

//npx playwright test tests/locators.spec.js
