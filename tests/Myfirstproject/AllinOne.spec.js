//Clickng on a button
const { test,expect } = require("@playwright/test")

test("Clicking on TestCases button", async({page})=>{

    await page.goto("http://automationexercise.com")
    let button= page.locator("a[href='/test_cases']");
    await expect(button).toBeVisible
    await page.button.click() 

})
