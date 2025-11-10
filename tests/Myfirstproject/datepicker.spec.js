const{test,expect}=require("@playwright/test")
test("date picker", async function ({page}) {
    await page.goto("https://testautomationpractice.blogspot.com/")
    //i) directly filling the data
    //await page.fill("#datepicker","02/26/2025")
    await page.click("#datepicker")
    //ii)selecting the date with values
    const Year='2025'
    const month='February'
    const day='14'
    while(true)
    {
   const currentmonth= await page.locator("//span[@class='ui-datepicker-month']").textContent()
   const currentyear= await page.locator("//span[@class='ui-datepicker-year']").textContent()
           if(currentmonth==month && currentyear==Year)
       {
           break;
       }
       await page.locator("//span[@class='ui-icon ui-icon-circle-triangle-e']").click
    
    }
   const dates= await page.$$("//a[@class='ui-state-default']")
   for (const date of dates)
   {
    if(await date.textContent()==day)
    {
        await date.click()
        break;
    }
   }
   await page.waitForTimeout(2000)

   //iii) using x path and directly selecting the date without loop
   await page.click("a[@class='ui-state-default'] [text()='${day}']")

})
