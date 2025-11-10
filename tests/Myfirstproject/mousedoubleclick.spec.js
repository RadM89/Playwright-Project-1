import{test,expect} from "@playwright/test"
import { Console } from "console"
test("Double click action using mouse", async ({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/")
    const button=await page.locator("//button[text()='Copy Text']")
    const text1=await page.locator("#field1").textContent()
    await button.dblclick()
    const text2=await page.locator("#field2").textContent()
    
    if(text1==text2);
    {
        console.log("copied content are same") 
    }
    await page.waitForTimeout(5000)
    
}
)