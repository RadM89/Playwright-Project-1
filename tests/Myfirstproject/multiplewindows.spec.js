const{test,expect, chromium}= require("@playwright/test")
test("mulitple windows or page handling", async()=>
{
        const browser= await chromium.launch()
        //browser contains context , and context contains multiple pages
        const context= await browser.newContext()

        const page=await context.newPage()
        //creating another page
       // const page2= await context.newPage()

      // const allpages= context.pages() //gives all the pages
       //console.log(allpages.length)
    //    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    //    await page2.goto("https://www.orangehrm.com/")

    // approach 2
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    const pagepromise=await context.waitForEvent('page')
    await page.locator("//a[normalize-space()='OrangeHRM, Inc']").click()
    const page2= await pagepromise;
    await page2.locator("//div[@class='d-flex web-menu-btn']//li[1]//a[1]").click()
})
