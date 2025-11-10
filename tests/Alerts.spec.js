const { test,expect } = require("@playwright/test")

test("Handling the alerts",async ({page}) =>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    
    page.on("dialog", async (d) => {
        expect(d.type()).toContain("alert")
        expect(d.message
            ()).toContain("I am a JS script")
        await d.accept()    

    })
    await page.locator("//button[text()='Click for JS Alert']").click()
    const t=await page.locator("//p[@id='demo']").textContent()
    console.log("Message is", +t)
})

test("Confirm alert box", async function ({page}) {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    page.on("dialog", async (dialogWindow) => {
        expect(dialogWindow.type()).toContain("confirm")
        expect(dialogWindow.message()).toContain("I am a JS Confirm")
        await page.waitForTimeout(2000)
        await dialogWindow.dismiss() 
       // await dialogWindow.accept()
    
})
await page.locator("//button[text()='Click for JS Confirm']").click()
})

test("Confirm JS Prompt", async function ({page}) {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    page.on("dialog", async (dialogWindow) => {
        expect(dialogWindow.type()).toContain("prompt")
        expect(dialogWindow.message()).toContain("I am a JS prompt")
        await page.waitForTimeout(2000)
        await dialogWindow.accept("Hello")
    
})
await page.locator("//button[text()='Click for JS Prompt']").click()
})

test("alert appearing after five seconds", async({page})=>{

    await page.goto("https://www.tutorialspoint.com/selenium/practice/alerts.php")
    page.on("dialog", async(dialog)=>
    {
        expect(dialog.type()).toContain("alert")
        expect(dialog.message()).toContain("Hello just appeared")
        await dialog.accept()

})
 await page.locator("//button[@onclick='myMessage()']").click()
 await page.waitForTimeout(1000)


})