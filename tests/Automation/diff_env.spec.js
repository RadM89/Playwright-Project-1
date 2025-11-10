const{test,expect}= require("@playwright/test")

test("Launch multiple environment", async({page})=>{
    console.log(process.env.url)
    const urlname= process.env.url as String;
        await page.goto(urlname);
        await page.waitForTimeout(2000)




});