const{test,expect}=require("@playwright/test")

test("For loop", async({page})=>
{
    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.locator("#email1").fill("demouser@email.com")
    await page.locator("#password1").fill("admin321")
    await page.locator("//button[text()='Sign in']").click()
    const Elements=await page.$$("//div[@class='course-content']")
    const cartbutton=await page.locator("//button[normalize-space()='Add to Cart']")

    for (const i=0;i<cartbutton.length;i++)
    {
        const text= await Elements[i].textContent()
        if(text.includes("Selenium automation2"))
        {
            cartbutton[i].click()
            break;
        }
    }
})