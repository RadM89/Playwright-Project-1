const{test,expect}=require("@playwright/test")
const exp = require("constants")
//import {test,expect} from '@playwright/test';
test.skip("Firstever testcase", async ({page}) =>
{
    await page.goto("https://practice.expandtesting.com/inputs")
    await page.locator("#input-number").fill("26")
    await page.locator("#input-text").fill("Myname")
    await page.locator("#input-password").fill("admin")
    await page.pause()

})


test("Title verification", async ({page}) =>
{
    await page.goto("https://www.demoblaze.com/")
    const Pagetitle=page.title()
    console.log(Pagetitle)
    //await expect(page).toHaveTitle("STORE")
    await page.click("#login2")
    const loginbox=await page.locator("#loginusername")
    await expect(loginbox).toBeVisible()
    await expect(loginbox).toBeEmpty()
    await expect(loginbox).toBeEditable()

    await page.fill(loginbox,"Hello")

    //to get al the product name
    /*await page.waitForSelector("//a[@class='hrefch']")
    /const products=await page.$$("//a[@class='hrefch']")
    

    for(const product of products)
    {
        const name=await product.textContent()
            console.log(name)
    }*/


})
