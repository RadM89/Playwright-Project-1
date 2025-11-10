const { test,expect } = require("@playwright/test")

test("tooltip handle" , async({page})=>{

    //  await page.goto("https://www.tutorialspoint.com/selenium/practice/tool-tips.php")
    //  const tip=await page.locator("//button[@title='Tooltip on top']").textContent()
    //  console.log(tip)

    await page.goto("https://www.tutorialspoint.com/selenium/practice/select-menu.php")
    await page.locator("#inputGroupSelect03").selectOption({label:"Proof."})
await page.waitForTimeout(2000)


})

test("file upload", async({page})=>{

    await page.goto("https://www.tutorialspoint.com/selenium/practice/upload-download.php")
    await page.locator("#uploadFile").setInputFiles("./upload/KMAP.png")
    await page.waitForTimeout(3000)
})

test("Download a file", async ({page})=>{

    await page.goto("http://tutorialspoint.com/selenium/practice/upload-download.php")
    const downloadPromise = page.waitForEvent('download'); // await should not be used here
    await page.locator('#downloadButton').click();
    const download = await downloadPromise;
    
    
    // Wait for the download process to complete and save the downloaded file somewhere.
    await download.saveAs('./downloads' + download.suggestedFilename());    

})
