const {test,expect}= require("@playwright/test")
const exp = require("constants")
const { request } = require("http")
 var userid;
test("Create user using API", async({request})=>
{
    const response= await request.post("https://reqres.in/api/users",
                        {
                            data:{"name":"InvalidUser","job" :"trainee"},
                            headers:{"Accept":"appllication/json"}

                        });
    console.log(response.json())
    expect(response.status()).toBe(201)
    var res=await response.json()
    userid=res.id
})
test("Getting user from API Testing", async ({request}) =>
    {
        const response=await request.get("https://reqres.in/api/users?page=2")
        console.log(await response.json())
        expect( response.status()).toBe(200)
    })

test("Update user using API testing", async({request})=>
{
    const response=await request.patch("https://reqres.in/api/users/"+userid,
    {
        data:{"name":"InvalidUser1","job" :"trainee"},
        headers:{"Accept":"appllication/json"}

    });

})
test("Delete user using API testing", async({request})=>
{
    const response=await request.delete("https://reqres.in/api/users/"+userid)
    expect(response.status()).toBe(204)


})