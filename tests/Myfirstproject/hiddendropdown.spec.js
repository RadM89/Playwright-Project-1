const{test,expect}=require("@playwright/test")
test.skip("HiddenDropdown selection",async({page}) =>
{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.waitForTimeout(5000)
    await page.fill("//input[@placeholder='Username']","Admin")
    await page.fill("//input[@placeholder='Password']", "admin123")
    await page.click("//button[@type='submit']")
    await page.click("[href='/web/index.php/pim/viewPimModule']")
    await page.click("//body[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/form[1]/div[1]/div[1]/div[6]/div[1]/div[2]/div[1]/div[1]/div[2]/i[1]")
 // job title field is not able to findout, turn on debugger is not working in chrome
 

})

test("dropdownhandle example", async ({page})=>{

    await page.goto("https://www.globalsqa.com/demo-site/select-dropdown-menu/")
    //await page.locator("(//select)[1]").selectOption({label:"Zimbabwe"});

    const options= await page.$$("(//select)[1]")
     for(const i of options)
     {
        let text= await i.textContent();
       // console.log(text)
        if(text=="Yemen")
        {
         await page.getByRole("('combobox')", {value:"YEM"})
        }
     }
     await page.waitForTimeout(4000)
})