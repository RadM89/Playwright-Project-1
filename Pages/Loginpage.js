class Loginpage
{
    constructor(page)
    {
        this.page=page
        this.username="#email1"
        this.password="#password1"
        this.loginbutton="//button[text()='Sign in']"
    }

    async Loginf()
    {
        await this.page.fill(this.username,"demouser@email.com", {delay:200})
        await this.page.fill(this.password,"admin321")
        await this.page.click(this.loginbutton)
    }
}

module.exports=Loginpage