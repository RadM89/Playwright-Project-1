const{test,expect}=require("@playwright/test")
//const testdata=JSON.parse(JSON.stringify( require("../testdata123.json"))) // stringify converts JSON file to JSON string.
const testdata=require("../testdata123.json")
// this is used to resize the window
//test.use({viewport:{width:1000,height:800}})

testdata.forEach((data)=>{
 test("Login test case with multiple user" + data.id , async({page})=>
{ 

    await page.goto("https://opensource-demo.orangehrmlive.com/web/incdex.php/auth/login")
    await page.waitForTimeout(3000)
     await page.getByPlaceholder("Username").fill(data.username)
     await page.locator("//input[@placeholder='Password']").fill(data.password)
     await page.locator("//button[@type='submit']").click()
    //  const Loginurl= await page.url()
    //  await expect(Loginurl.includes("dashboard")).toBeTruthy

})
})