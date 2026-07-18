exports.Loginpage1 = class Loginpage1{

    constructor(page){
        this.page=page;
        this.signbutton='//a[@id="signin2"]';
        this.log='//input[@id="sign-username"]';
        this.pass='#sign-password';
        this.inbut='button[onclick="register()"]';
    }


async urllog()
{
 await this.page.goto('https://demoblaze.com/index.html');
}
async loginfun(email,password)
{
   
    await this.page.locator(this.signbutton).click();
    await this.page.locator(this.log).fill(email);
    await this.page.locator(this.pass).fill(password);
    await this.page.locator(this.inbut).click();
}
};
   