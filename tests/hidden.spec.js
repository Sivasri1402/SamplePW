const { test, expect } = require('@playwright/test')
//test.describe.configure({mode:"parallel"})
//test.describe.configure({mode:"serial"})--mostly run for inter depency case if 1 tets depend on other
test.skip('hide', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    await page.goto("https://google.com/")

    await page.goBack();
    //await page.goForward();
    //await page.goBack();
    await expect(await page.getByPlaceholder("Hide/Show Example")).toBeVisible();
    await page.locator("#hide-textbox").click()
    await expect(await page.getByPlaceholder("Hide/Show Example")).toBeHidden();
    await page.locator("#show-textbox").click()
    await expect(await page.getByPlaceholder("Hide/Show Example")).toBeVisible()

})


test('@web alert', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")

    page.on('dialog', async dialog => {

        console.log(await dialog.message());
        console.log(await dialog.type());
        await dialog.accept();

    })


    await page.locator("#alertbtn").click()

})


test('@web confirm', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")



    page.on('dialog', async dialog => {

        console.log(await dialog.type())
        console.log(await dialog.message())
        await expect(await dialog.message()).toContain("Hello , Are you sure you want to confirm?")
        await dialog.dismiss()
    })

    await page.locator("#confirfmbtn").click()
})


test('prompt', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    page.on('dialog', async dialog => {

        console.log(await dialog.type())
        console.log(await dialog.message())
        console.log(await dialog.defaultValue());
        await dialog.accept("Sivasri!")
    })

    await page.locator("#promptBtn").click()
    console.log(await page.locator("#demo").textContent())
})

test('hover', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")

    const mouse = await page.locator("#mousehover")

    await mouse.hover();
    const loc = await page.locator("//div[@class='mouse-hover-content']")
    await loc.locator("//a[text()='Top']").click()
    await page.waitForTimeout(5000)

})

test('rightclick', async ({ page }) => {

    await page.goto("http://swisnl.github.io/jQuery-contextMenu/demo.html")
    await page.locator("//span[text()='right click me']").click({ button: 'right' })
    await page.waitForTimeout(5000)
})

test('doubleclick', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("//button[text()='Copy Text']").dblclick()
    console.log(await page.locator("#field2").inputValue())
    await page.waitForTimeout(5000)


})


test('draganddrop', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    const src = await page.locator("#draggable")
    const target = await page.locator("#droppable")

   // await src.dragTo(target)

   await src.hover()
   await page.mouse.down()

   await target.hover()
   await page.mouse.up()


})

test('keyboard', async({page})=>{

    await page.goto("https://gotranscript.com/text-compare")
    await page.getByPlaceholder("Paste one version of the text here.").fill("Hi Sivasri Here!!")

    await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+C")

    await page.keyboard.down("Tab")
    await page.keyboard.up("Tab")

    await page.keyboard.press("Control+V")

    await page.keyboard.down("ArrowLeft")
    await page.keyboard.up("ArrowLeft")

    await page.keyboard.press("Shift+S")

    await page.waitForTimeout(5000)
    
})


//npx playwright test hidden.spec.js --grep=@web --reporter=