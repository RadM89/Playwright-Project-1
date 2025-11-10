const{test,expect}=require("@playwright/test")
 test("My first google test case", async ({page})=>
    {
    await page.goto("https://www.google.com")
      const url= await page.url()
      const Title= await page.title()
      console.log("Loaded page is:" +Title)

 })