const{expect}=require("@playwright/test")

class Homepage
{
    constructor(page)
    {
        this.page=page
        this.menu="//img[@alt='menu']"
        this.signout="//button[text()='Sign out']"
        this.cartbutton="//button[normalize-space()='Add to Cart']"
        this.removefromcart="//button[normalize-space()='Remove from Cart']"
        this.coursecontent="//div[@class='course-content']"
    }

    async Homepagesignout(page)
    {
        await this.page.click(this.menu)
        await this.page.click(this.signout)
    }

    async Addtocart()
    {
        for (const i=0; i<(this.coursecontent).length;i++)
        {
            const coursetext= await this.coursecontent[i].textcontent()
            if (coursetext.includes("Selenium With java"))
                await this.page.hover(this.coursecontent)
                await this.page.click(this.cartbutton)
                break;

        }

        
    }

    /*async RemovefromCart()
    {
      await this.page.click(this.removefromcart)
    }*/

}

module.exports=Homepage