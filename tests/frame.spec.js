import{test} from '@playwright/test'

test('iframe', async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/#top")

    const frame1=await page.frameLocator("#courses-iframe")

    await frame1.locator("li a[href='lifetime-access']:visible").click()
    const text=await frame1.locator(".text h2").textContent()
    const num=text.split(" ")[1]
    console.log(num)
})


test.only('frame', async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/#top")

   const framenew= await page.frame("iframe-name")//name
   //const framenew=await page.frame({url:'https://legacy.rahulshettyacademy.com/'})--url
    await framenew.locator("li a[href='lifetime-access']:visible").click()
    const text=await framenew.locator(".text h2").textContent()
    const num=text.split(" ")[1]
    console.log("number is"+num)

    const allframe=await framenew.childFrames();
    console.log(allframe.length)

})
