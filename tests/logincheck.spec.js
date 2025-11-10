const{test,expect}=require("@playwright/test");
const loginpage=require("../Pages/Loginpage")
const Homepage=require("../Pages/homepage")

test("login feature check", async ({page}) =>
{
    await page.goto("https://freelance-learn-automation.vercel.app/login")
    const LOGIN= new loginpage(page)
    const HOMEPAGE= new Homepage(page)
    await LOGIN.Loginf()
    //await page.pause() - makes the execution pause.
    //await HOMEPAGE.Homepagesignout()
    await HOMEPAGE.Addtocart()
    //await HOMEPAGE.RemovefromCart()
}
)
