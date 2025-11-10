const{test,expect}=require("@playwright/test")
test("Page screenshot", async ({page}) =>
     {
     await page.goto("https://www.opencart.com/index.php?route=cms/demo")
     //await page.screenshot({path:'Homepage.png'}) // directly saved under project folder
     await page.screenshot({path:"tests/screenshots/"+Date.now()+"HomePage.png"})// saves the screenshots under this screenshot folder

})
test("Full page screenshot", async function ({page}) {
    await page.goto("https://www.opencart.com/index.php?route=cms/demo")
    await page.screenshot({path:"tests/screenshots/"+Date.now()+"HomePage.png", fullPage:true})
    
})

test("Element screenshot", async function ({page}) {
    await page.goto("https://demo.opencart.com.gr/")
    await page.locator("//a[text()='MacBook']").screenshot({path:"tests/screenshots/"+Date.now()+"productname.png"})
})