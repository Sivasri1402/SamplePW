const { test ,expect} = require('@playwright/test')

test('usingbrowserfixture', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const url=await page.url()
    console.log("url is"+ url)
});

test('usingpagefixture', async({page})=>{

await page.goto("https://google.com")

//get title and url
const title=await page.title()

console.log(title)


//check title is correct or not by using assertion

await expect(page).toHaveTitle("Google");

})

// npx playwright test tests/uibasics.spec.js