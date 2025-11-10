const{test,chromium}=require('@playwright/test')
const { PerformanceResourceTiming } = require('node:perf_hooks')
test("new pages", async () =>{

    const browser=await chromium.launch({headless:false})
    const context=await browser.newContext() // browser cache, server all others will not be carry forwarded
    const page=await context.newPage()
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.fill("#username","student")
    await page.fill("#password","Password123")
    await page.click("#submit")

    //const newcontext=await browser.newContext() // when this is created, old tab,browser histroy is not carry forwarded.
   // const page2=await newcontext.newPage()

    const page1=await context.newPage()
    await page1.goto("https://practicetestautomation.com/practice-test-login/")
    await page1.waitForTimeout(2000)

})