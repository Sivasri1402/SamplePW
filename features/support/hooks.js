const { Before, After,AfterStep,Status } = require('@cucumber/cucumber')
const { POManager } = require('../../pageobjects/POManager')
const playwright = require('@playwright/test')
//before ,after --before run each scenario (testcase) if have 2 means srun before each scenario
//beforestep,afterstep--before run each steps like give,when
//beforeall--run vbefore overall scenarios if have 2 means srun before overall
Before(async function () {

    const browser = await playwright.chromium.launch({ headless: false })
    const context = await browser.newContext()
    this.page = await context.newPage()
    //browser page creation shld call befor

})

After(function () {
 console.log("I am execute at end cause of After")
})

AfterStep(async function ({ result }) {
  // This hook will be executed after all steps, and take a screenshot on step failure
  if (result.status === Status.FAILED) {
    await this.page.screenshot({path:'cucumberfail.png'})
  }
})

Before({ tags: '@foo' }, function () {
  // This hook will be executed before scenarios tagged with @foo
})

Before({ tags: '@foo and @bar' }, function () {
  // This hook will be executed before scenarios tagged with @foo and @bar
})

Before({ tags: '@foo or @bar' }, function () {
  // This hook will be executed before scenarios tagged with @foo or @bar
})