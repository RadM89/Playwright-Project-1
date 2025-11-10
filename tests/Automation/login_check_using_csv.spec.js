import {test,expect} from "@playwright/test"
import fs from "fs";
import {parse} from "csv-parse/sync";
const records =parse(fs.readFileSync("testdata/data.csv"),                  
{
columns:true,
skip_empty_lines:true,
//delimiter: ";"
})

records.forEach((element)=>
{
test("Check login functionality" + element.Id, async({page})=>{

    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.getByPlaceholder("Enter Email").fill(element.email)
    await page.getByPlaceholder("Enter Password").fill(element.password)
    await page.waitForTimeout(1000)

})
})