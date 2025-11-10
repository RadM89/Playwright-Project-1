const {test,expect}=require("@playwright/test")
test("Keyboard actions", async({page})=>

{
    await page.goto("https://gotranscript.com/text-compare")
    await page.locator("[name='text1']").fill("Welcome to Automation")
    //await page.locator("name=text2")
    

    //ctrl+A action
    await page.keyboard.press('Control+A')  //combination of 2 keys
    //ctrl+c action
    await page.keyboard.press('Control+C')
    //Tab action
    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab')
    //ctrl+v action
    await page.keyboard.press('Control+V')

}





)