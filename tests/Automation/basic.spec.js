import {test,expect} from "@playwright/test"
import exp from "constants"

// test("URL check", async({page})=>

// {
// await page.goto("https://www.lambdatest.com/selenium-playground/")
// await page.locator("//a[normalize-space()='Simple Form Demo']").click()
// await expect(page.url()).toContain('simple-form-demo')
// page.locator("//input[@id='user-message']")
// const str= "Welcome to Lambda Test"
// await page.locator("//input[@id='user-message']").fill(str)
// await page.locator("#showInput").click()
// const text= await page.locator("//p[@id='message']").textContent()
// await page.waitForTimeout(2000)
// await expect(text).toMatch(str)
// console.log(text)

// })

test.skip("Third Test scenario", async({page})=>
{
    await page.goto("https://www.lambdatest.com/selenium-playground/")
    await page.locator("//a[normalize-space()='Input Form Submit']").click()
    await page.locator("#name").fill("asgmnt")
    await page.getByLabel('email').fill("test@user.com")
    await page.getByRole("textbox",{name:'password'}).fill("test")
    await page.getByPlaceholder("Company").fill("xyz")
    await page.locator("#websitename").fill("www.test.com")
    await page.locator("//select[@name='country']").selectOption({value:"US"})
    await page.locator("#inputCity").fill("abc")
    await page.getByPlaceholder("Address 1").fill("123")
    await page.getByPlaceholder("Address 2").fill("456")
    await page.locator("//input[@id='inputState']").fill('OJAH')
    await page.locator("#inputZip").fill('8765')
    await page.getByRole('button',{name:'Submit'}).click()
    await page.waitForTimeout(3000)
    const msg=await page.locator("//p[@class='success-msg hidden']").textContent()
    console.log(msg)
})

test("Fourth Test scenario", async({context})=>
    {
        const page= await context.newPage()
         await page.goto("https://demo.automationtesting.in/Frames.html")
        //  const frameLocator= page.frameLocator("#singleframe")
        // await frameLocator.locator("input[type='text']").fill("Welcome")
        // await page.waitForTimeout(3000)
       await page.locator("//a[normalize-space()='Iframe with in an Iframe']").click()
         const outerFrame= page.frameLocator("//iframe[@src='MultipleFrames.html']")
         const innerframe= page.outerFrame.frameLocator("//iframe[@src='SingleFrame.html']")
        await page.innerframe.locator("//input[@type='text']").fill("Welcome")
    })