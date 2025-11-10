const{test,expect}=require("@playwright/test")
test("My First testcase@sanity",async function ({page}) {
    console.log("Hello Automation")
})

test("My second testcase@reg", async function ({page}) {
    expect(12).toBe(12)
    
})

test("My thrid testcase@sanity", async function ({page}) {
    expect(true).toBeTruthy
    
})

// skips this test case
test("My fourth testcase@sanity@reg", async function ({page}) {
    expect(true).toBeTruthy
    
})

test("My fifth test case", async function ({page}) {
    expect("Radhika").toContain("Radhika")
    expect(true).toBeTruthy
})

//executes only this test case
test("My seventh test ",async function ({page}) {
    expect(false).toBeFalsy
})