const {test,expect} = require ('playwright/test');

test.describe("suits",()=>
{


test("homepaege", async({page})=>
{
    await page.goto('https://demoblaze.com/index.html');
    const pageTitle=page.title();
    console.log('page title is ',pageTitle);
   await expect(page).toHaveTitle('STORE');
    await expect(page).toHaveURL('https://demoblaze.com/index.html');
    page.close;
})

test("homepaegesuit", async({page})=>
{
    await page.goto('https://demoblaze.com/index.html');
    const pageTitle=page.title();
    console.log('page title is ',pageTitle);
   await expect(page).toHaveTitle('STORE');
    await expect(page).toHaveURL('https://demoblaze.com/index.html');
    page.close;
})
})