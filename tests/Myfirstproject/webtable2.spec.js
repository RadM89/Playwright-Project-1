const{test,expect}=require("@playwright/test")

test("Webtable validation", async({page})=>{
    
    await page.goto("https://demoqa.com/webtables")
    await page.waitForTimeout(2000)
    const tbl= await page.locator("//div[@class='rt-table']")
    const coloumns= await tbl.locator("(//div[@class='rt-tr'])")
    console.log(await coloumns.count())
})