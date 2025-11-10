import{test,expect} from "@playwright/test"
import { request } from "http"

test("Get All Products List", async ({request}) =>
{
   const res= await request.get("https://automationexercise.com/api/productsList")
   console.log(await res.json())
  // expect(await res.status()).toBe(200)

})

test("POST To All Products List", async({request})=>
{
    const response=await request.post("https://automationexercise.com/api/productsList",
        {
            data:{}
        

            }
        );
     expect(response.status()).toBe(405)
})

test("Get All Brands List", async({request})=>
{

        const res=await request.get("https://automationexercise.com/api/brandsList")
        console.log(await res.json())
        expect(res.status()).toBe(200)

}
)
test("PUT To All Brands List",async({request})=>
    {
    
            const res=await request.put("https://automationexercise.com/api/brandsList")
            console.log(await res.json())
            expect(res.status()).toBe(405)
        
    }
        )
test("POST To Search Product", async function ({request})

{
    await request.post("https://automationexercise.com/api/searchProduct",
        {
            data:{"name":"jean","price":"Rs. 800","brand":"H&M","category":[]}


        }

    )
})

test.only("POST To Search Product without search_product parameter", async function ({request})
 {
    const response=await request.post("https://automationexercise.com/api/searchProduct",
        {
            data:{"name":"","brand":""}
        }
    )
    expect(await response.status()).toBe(400)
    expect(await response.statusText()).toHaveText("Bad request")
    expect(await response.text()).toHaveText("search_product parameter is missing in POST request")
})