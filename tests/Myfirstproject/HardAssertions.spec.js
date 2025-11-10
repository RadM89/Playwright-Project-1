import{test,expect} from '@playwright/test'
import exp from 'constants'

//all hard assertions fails at one place rest of the statements which will not run, terminate the execution. 
test('assertionstest', async({page})=>
{
    await page.goto("https://demo.nopcommerce.com/register?returnUrl=%2F")
    //expect (page).toHaveURL() method-to check page has url or not
   await expect(page).toHaveURL("https://demo.nopcommerce.com/register?returnUrl=%2F")
    //expect(page).toHaveTitle() method to check page has title
    await expect(page).toHaveTitle("nopCommerce demo store. Register")
    //expect(locator).toBeVisible() method to check the element is visible or not
    const logo=await page.getByAltText("nopCommerce demo store")
    await expect(logo).toBeVisible()
    //expect(locator).toBeChecked
    const maleradiobuton=await page.locator("#gender-male")
        await maleradiobuton.click()
        await expect(maleradiobuton).toBeChecked() //checks the radio button is enabled , then returns true
        //for checkbox
        const checkbox=await page.locator("#Newsletter")
        await expect(checkbox).toBeChecked
    //expect(locator).toBeEnabled- need to write the code
    //expect(location).toHaveCount()
    const days=await page.$$("$(select[name='DateOfBirthMonth']")
    await expect(days).toHaveCount(13)



}





)