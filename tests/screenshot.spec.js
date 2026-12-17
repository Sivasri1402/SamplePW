const { test, expect } = require('@playwright/test')

test('hide', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")

    await expect(await page.getByPlaceholder("Hide/Show Example")).toBeVisible();
    await page.screenshot({ path: 'screenshot1.png' })
    await page.screenshot({ path: 'screenshot2.png', fullPage: true })
    await page.locator("#hide-textbox").click()
    await expect(await page.getByPlaceholder("Hide/Show Example")).toBeHidden();

    await page.locator("#show-textbox").click()
    await expect(await page.getByPlaceholder("Hide/Show Example")).toBeVisible()
    await page.getByPlaceholder("Hide/Show Example").screenshot({ path: 'screenshot3.png' })
})


test.only('visual testing', async ({ page }) => {

    await page.goto("https://google.com/")
    //  await page.screenshot({path:'rediff.png',fullPage:true})

    //await expect(await page.screenshot({path:'rediffnew.png',fullPage:true})).toMatchSnapshot('rediff.png')
    await expect(await page.screenshot()).toMatchSnapshot('google.png', {maxDiffPixelRatio: 0.05})
})