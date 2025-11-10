const{test,expect }= require('@playwright/test')

test("Frames handling", async({page}) => {

    //iframe is an element where external page embedded
    await page.goto("https://docs.oracle.com/javase/8/docs/api/")
    const iframe=await page.frameLocator("//fame[@name='packageListFrame']")
    await iframe.locator("//a[text()='java.applet']").click()
})

test("second example of frames", async({page}) =>
{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    //using url
    const f=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
   await f.locator("input[name='mytext1']").fill("Hello")
    //frames using name of the frame
   // const frames=await page.frame("frame[src='frame_2.html']")
   //await frames.locator("input[name='mytext2']").fill("World")

})

test.skip("Inner frames access", async ({page}) =>
{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    const parentframe=await page.frameLocator("(//frame)[3]")
    //await parentframe.locator("input[name='mytext3']").fill("Automation")

    const childframe= await parentframe.childframe()
        
}



)