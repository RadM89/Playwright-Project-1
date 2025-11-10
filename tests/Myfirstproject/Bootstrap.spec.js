const{test,expect}=require("@playwright/test")

test("Bootstrap downdown", async({page}) =>

    {
        await page.goto("https://jquery-az.com/boots/demo.php?ex=63.0_2")
        //approach 1
       await page.locator("//span[@class='multiselect-selected-text']").click()
        //await expect(options).toHaveCount(11)
        //approach 2
        const options=await page.$$("ul>li label input")
        //await expect(option.length).toBe(11)

        //approach 3
        for(let option of options)
        {
            const value= await option.textContent();
            //console.log("Values is:", value)
            if(value.includes("Java") || value.includes("csharp"))
            {
                await option.click() // this is not working pls check
            }
                
        }
    await page.waitForTimeout(5000)    
    })