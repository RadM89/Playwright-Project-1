const{test,expect}=require("@playwright/test")
test("Multiple tabs handle",async function ({browser}) {

   const context= await browser.context()
   const page=await context.newpage()

   await page.goto("https://the-internet.herokuapp.com/windows")

   const [newpage]=await Promise.all()
        (
            [
                context.waitforEvent("page"),
                page.locator("//a[contains(@href,'facebook')])[1]").click()
            ]
        )

    
})