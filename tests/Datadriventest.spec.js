const{test,expect}=require("@playwright/test")
const testdata= JSON.parse(JSON.stringify(require("../testdata123.json")))

test.skip("datadrivertesting", async function ({page}){

    await page.goto("https://freelance-learn-automation.vercel.app/signup")
    await page.locator("//input[@id='name']").fill(testdata.username)
    await page.locator("//input[@id='email']").fill(testdata.email)
    await page.getByPlaceholder("password").fill(testdata.password)
    await page.waitForTimeout(2000)
    
})

 test.skip("Multile user data driven testing", function ()
 {
   for(const data of testdata)
   {
         test.describe('Login with user ${data.id}',function()
         {

            test("login with user", async function ({page}) {
                 await page.goto("https://freelance-learn-automation.vercel.app/signup")
                 await page.locator("//input[@id='name']").fill(data.username)
                 await page.getByPlaceholder("password").fill(data.password)
                })
         })
    }
    
   })