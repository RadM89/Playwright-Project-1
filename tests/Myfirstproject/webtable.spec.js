import{test,expect} from '@playwright/test'

test("Webtable handling", async function ({page}) 
{
    //to check the rows and columns
    await page.goto("https://testautomationpractice.blogspot.com/")
    const table=await page.locator("#productTable")
    const columns=await table.locator("thead tr th")
    console.log("Number of columns:", await columns.count())
    const rows= await table.locator("tbody tr")
    console.log("Number of rows:", await rows.count())
    expect(await columns.count()).toBe(4)
    expect(await rows.count()).toBe(5)
    await selectmultiledata(5,1,"Wireless Earbuds")

    //to select particular row/data
    /*const matchedrow=rows.filter({
        has:page.locator('td'),
        hasText:'Smartphone'
    })
    await matchedrow.locator("input").check()
    await page.waitForTimeout(3000)*/

    // select multiple product using reusebiliy function
    /*async function selectmultiledata(row,page,name)
     {
        const matchedrow=rows.filter({
            has: page.locator('td'), // this is giving the error
            hasText:name
        })
        await matchedrow.locator("input").check()*/

    //pagination - all data printing using loop
    for(const i=0;i<await rows.count();i++)
    {   
        const row=rows.nth(i)
        const tds=row.locator("td")
        for (const j=0;j<await tds.count()-1;j++)
        {
           console.log(await tds.nth(j).textContent())
        }

    }

        
})