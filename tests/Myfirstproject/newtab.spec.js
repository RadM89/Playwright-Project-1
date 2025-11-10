const{test,expect, chromium}= require("@playwright/test")

test("new tab handling", async()=>{

    const browser=await chromium.launch()
     const context=await browser.newContext()
     const page= await context.newPage()
 await page.goto("https://www.tutorialspoint.com/selenium/practice/links.php")
 const pagePromise=context.waitForEvent('page')
 await page.locator("//a[@target='_blank'][text()='Home']").click()
 const newpage= await pagePromise
 console.log(await newpage.url())
await newpage.waitForTimeout(2000)

})

test.only("second example of nested tabs", async()=>{
 
   const browser= await chromium.launch()
   const context= await browser.newContext()
   const page=await context.newPage()
    await page.goto("https://www.tutorialspoint.com/selenium/practice/browser-windows.php")
    const pp=context.waitForEvent('page')
   const pageprom= context.waitForEvent('page2')
    await page.locator("//button[@title='New Tab']").click()
    const page2= await pp
    console.log(await page2.url())
    await page2.locator("//a[@title='back to Selenium Tutorial']").click()
    const page3= await pageprom
    console.log(await page3.url())
    

})