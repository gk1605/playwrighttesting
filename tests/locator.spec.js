import {Loginpage1} from '../Jsfiles/Loginpage1.js';
const { test, expect } = require ('@playwright/test');

test('locator',async ({page})=>
{
const loginn = new Loginpage1(page);
await loginn.urllog();
await loginn.loginfun('pavanol','test@123');

    /*await page.goto('https://demoblaze.com/index.html');
    await page.locator('//a[@id="signin2"]').click();
    await page.locator('//input[@id="sign-username"]').fill("pavanol");
    await page.locator('#sign-password').fill("test@123");
    await page.locator('button[onclick="register()"]').click();
    await page.close();
    await page.goto('https://demoblaze.com/index.html');
    await page.waitForSelector("//div[@id='tbodyid']//div//h4/a");
    const links=await page.$$("//div[@id='tbodyid']//div//h4/a");
  for(const link of links)
    {
      const el=await link.textContent();
      console.log(el);
    }*/
  

});