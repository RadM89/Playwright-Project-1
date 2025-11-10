const{test,expect}=require("@playwright/test")

test("hover check", async ({page})=>
{
    await page.goto("https://demo.opencart.com.gr/")
    await page.hover("//a[normalize-space()='Desktops']")
    await page.click("//a[text()='Show All Desktops']")
}







)