const{test,expect}= require("@playwright/test")

test.describe("Group 1", ()=>{

test("Scenario one", async({page})=>
{
    console.log("This is first test case")
})

test("Scenario two", async({page})=>
{
     console.log("This is second test case")
})

})

test.describe("Group 2", ()=>{
test("Scenario three", async({page})=>
{
    console.log("This is third test case")
})
test("Scenario four", async({page})=>
{
    console.log("This is four test case")
})
})

test.describe.skip("Group 3", ()=>{
test("Scenario five", async({page})=>
{
    console.log("This is five test case")
})
test("Scenario six", async({page})=>
{
    console.log("This is six test case")
})
})
