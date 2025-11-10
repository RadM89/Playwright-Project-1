const { test,expect } = require("@playwright/test");

test("Browser content validation", async function ({page}) {

    await page.goto("https://freelance-learn-automation.vercel.app/signup")
    await page.locator("#state").selectOption({label:"Karnataka"})
    await page.locator("#state").selectOption({value:"Goa"})
    await page.locator("#state").selectOption({index:4})

    await page.waitForTimeout(2000)
    
})