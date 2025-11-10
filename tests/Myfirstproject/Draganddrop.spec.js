const{test,expect, chromium}=require("@playwright/test")
const { format } = require("path")

test("Drag and drop test", async ()=>

    {
        const browser= await chromium.launch({headless:false})
        const context= await browser.newContext()
        const page= await context.newPage()
        await page.goto("https://testautomationpractice.blogspot.com/")
       const Drag= page.locator("#draggable")
        const Drop= page.locator("#droppable")
        await Drag.dragTo(Drop)
        await page.waitForTimeout(2000)
        
        
        
    })


test.skip("Another DRAG AND DROP EXAMPLES", async function ({page}) {

    await page.goto("http://www.dhtmlgoodies.com/scripts/drag-drop-custom/demo-drag-drop-3.html")
    await page.dragAndDrop("#box5", "#box105")
    await page.waitForTimeout(2000)
   // page.clearAuth()
    //or else
   //const capital= await page.locator("#box5")
   //const country= await page.locator("#box105")

    
    // await capital.hover()
    // await page.mouse.down()  
    // await country.hover()
    // await page.mouse.up()
    // await page.waitForTimeout(2000)

    
})




