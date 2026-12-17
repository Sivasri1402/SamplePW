const { test, expect } = require('@playwright/test')


test('dropdown', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const dropdownval = await page.locator("select.form-control");

    //await dropdownval.selectOption({label:'Teacher'})
    //await dropdownval.selectOption({value:'consult'})
    //await dropdownval.selectOption({index:1})
    //await dropdownval.selectOption("Consultant");

    await page.selectOption("select.form-control","Teacher")

    await page.locator(".radiotextsty").nth(0).click();
    await page.locator(".radiotextsty").last().click();
    await page.locator("button#okayBtn").click();

    await expect(await page.locator(".radiotextsty").last()).toBeChecked();
    console.log(await page.locator(".radiotextsty").nth(0).isChecked());


    await page.locator("//input[@type='checkbox']").click();
    console.log(await page.locator("//input[@type='checkbox']").isChecked());

    await expect(await page.locator("//input[@type='checkbox']")).toBeChecked();
    await page.locator("//input[@type='checkbox']").uncheck();
    console.log(await page.locator("//input[@type='checkbox']").isChecked());

    await expect(await page.locator("//input[@type='checkbox']")).not.toBeChecked();
    await expect(await page.locator("//input[@type='checkbox']").isChecked()).toBeFalsy();

    await expect(await page.locator("[href*='documents-request']")).toHaveAttribute('class', 'blinkingText')
    //  await page.pause();
    //await page.waitForTimeout(5000)
})


test.skip('newpage', async ({ browser }) => {


    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const link = await page.locator("[href*='documents-request']")
    const [newpage] = await Promise.all([
        context.waitForEvent('page'),
        await link.click(),
    ])

    const newtxt = await newpage.locator(".red").textContent();
    console.log(newtxt)

    const txt = newtxt.split("@")
    console.log(txt[0])
    console.log(txt[1])
    const mail = txt[1].split(" ")
    console.log(mail[0])
    await page.locator("#username").fill(mail[0])

    console.log(await page.locator("#username").inputValue())






})

test('newpage2', async ({ browser }) => {


    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
   
    const nlink = await page.locator("[href*='documents-request']")

 const pagepromise=context.waitForEvent('page')
    await nlink.click()
    const newpage3=await pagepromise
    const n1=await newpage3.locator(".red").textContent();
    console.log(n1)
 const allpg=context.pages()
    console.log(allpg.length)

    await allpg[0].bringToFront();
    console.log(await allpg[0].title());

})
//npx playwright test tests/staticdropdown.spec.js