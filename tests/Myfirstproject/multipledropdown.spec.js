const{test,expect}= require("@playwright/test")

test("multiple drop down value handling", async({page})=>{

    await page.goto("https://www.tutorialspoint.com/selenium/practice/select-menu.php")
    await page.locator("//span[contains(@class,'mbsc-textfield-tags-placeholder mbsc-ios')]").click()
    await page.waitForSelector("#demo-multiple-select")
    await expect(page.locator("#demo-multiple-select")).toBeVisible()
    await page.locator("#demo-multiple-select").selectOption({value:"Books"},{value:"Movies, Music & Games"})


})
