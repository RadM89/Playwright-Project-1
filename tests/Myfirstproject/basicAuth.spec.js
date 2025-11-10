import{test,expect} from '@playwright/test'

test("autosuggestion drop down box", async ({page}) =>

{
    // below is one way of sending the credentials in the url only. but this is not a good practice
  //  await page.goto("https://admin:admin@practice.expandtesting.com/basic-auth")
   
  // const username= "admin"
  // const password="admin"
  // const authHeader = "Basic "+btoa(username+":"+password)
  // page.setExtraHTTPHeaders({Authorization:authHeader}) //header :value
  await page.goto("https://practice.expandtesting.com/basic-auth")
  await page.authenticate({username:'admin',password:'admin'})
  
})