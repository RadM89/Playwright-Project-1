const{test,expect}=require("@playwright/test")

test.only("textbox", async function ({page}) {

   // await page.goto("https://www.tutorialspoint.com/selenium/practice/radio-button.php")
   // await page.locator("//input[@value='igottwo']").click()

//    await expect(page.locator("//input[@value='igottwo']")).toBeChecked()
//    await expect(page.locator("//input[@value='option3']")).toBeDisabled()
//     await expect(page.locator("//div[@id='check']")).toHaveText("You have checked Yes")    

    // await page.goto("https://www.tutorialspoint.com/selenium/practice/check-box.php")
    // await page.locator("#c_io_1").check()
    //   await page.waitForTimeout(2000) 
    //   await expect(page.locator("#c_bs_1")).not.toBeChecked()

///////// getting inner text of the text field
     await page.goto("https://www.tutorialspoint.com/selenium/practice/buttons.php")
     const btn=await page.locator("//button[@class='btn btn-primary']")
     await btn.click()
    await expect(page.locator("#welcomeDiv")).toBeVisible()
    const value= await page.locator("#welcomeDiv").textContent()
    console.log(value)
    await expect(value).toContain("You have done a dynamic click")

})

test("Webtables validation", async({page})=>{
    await page.goto("https://www.tutorialspoint.com/selenium/practice/webtables.php")
//     const table= page.locator("//table[@class='table table-striped mt-3']")
//     //const header=table.locator("thead")
//    //console.log( await header.textContent()) //gives header text

//     const rows=table.locator("tbody tr")
//     console.log(await rows.count()) // to get the row count
//     const col=rows.locator("td")
//     console.log(await col.count()) // gives overall count of cell
    
const rows=await page.locator("//table[@class='table table-striped mt-3']//tr").count()
console.log(rows) // including heading of the table
const head=await page.locator("//table[@class='table table-striped mt-3']//thead//th").count()
console.log(head)

for(let i=0;i<=rows;i++)
{
const name=await page.locator("//table[@class='table table-striped mt-3']//tbody//tr//td[1]").nth(i);
const firstname=await name.textContent()
console.log(firstname)
if(firstname==='Cierra')
{
    await page.click("//a[@class='edit-wrap']")
    break;
}
}
    await page.waitForTimeout(2000)
})

    