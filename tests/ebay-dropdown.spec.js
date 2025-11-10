const{test,expect}=require("@playwright/test")
test.skip("Ebay home page", async function ({page}) {
 await page.goto("https://www.ebay.com/")
 await page.locator("(//a[contains(text(),'Electronics')])[1]").hover()
})

//file insertion :
test.skip("File upload and removing files", async function ({page}) {

    // await page.goto("https://the-internet.herokuapp.com/upload")
    // await page.locator("#file-upload").setInputFiles("./upload/KMAP.png")
    // await page.locator("#file-submit").click()

    //removing the file
    // await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")
    // await page.locator("#filesToUpload").setInputFiles("./upload/paint-4.png", "./upload/paint-6.png")
    // await page.waitForTimeout(3000)
    // //Passing empty array to setInputFiles() makes unselect the files if you are already selected.
    // await page.locator("#filesToUpload").setInputFiles([])
    // await page.waitForTimeout(3000)
    // expect(await page.locator("//li[normalize-space()='No Files Selected']")).toHaveText("No Files Selected")

    await page.goto("https://sample-files.com/documents/txt/")
   const Download= await Promise.all([
    page.waitForEvent("Download"),
    page.click("//a[text()='Download Simple Text']")
    ])

    const filename= Download[0].suggestedFilename()
    await Download[0].saveAs(filename)
    
})
// Keyboard activies like, select
test.skip("testing keyword selection", async function ({page}) {

    await page.goto("https://www.google.com/")
    await page.locator("textarea[name='q']").fill("India")
    await page.keyboard.press("Enter")
    await page.locator
})

test.skip("Testing the dropdown using keyboard method", async function ({page}) {
    
    await page.goto("https://www.google.com/")
    await page.locator("textarea[name='q']").fill("national")
    await page.locator("//div[@class='erkvQe']//ul[@role='listbox']")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")
    
})

test.skip("Testing the dropdown using keyboard method using loop", async function ({page}) {
    
    await page.goto("https://www.google.com/")
    await page.locator("textarea[name='q']").fill("national")
    await page.locator("//div[@class='erkvQe']//ul[@role='listbox']")
   const elements= await page.$$("//div[@class='erkvQe']//ul[@role='listbox']")

   for(let i=0;i<elements.length;i++)
   {
    const text=await elements[i].textContent()
    if (text.includes("flower"))
    {

        text[i].click()
        break;
    }
   }

})

test.only("Drodown selection", async ({page}) =>
{
    await page.goto("https://testautomationpractice.blogspot.com/")
    
    //await page.locator("//select[@id='country']").selectOption({value:"india"})
    await page.locator("//select[@id='country']").selectOption({label:"Japan"})
    //await page.locator("//select[@id='country']").selectOption({index:1})
    //await page.locator("//select[@id='country']").selectOption("canada")
    await page.waitForTimeout(3000)


})