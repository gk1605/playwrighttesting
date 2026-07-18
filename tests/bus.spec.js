//import {test,expect} from '@playwright/test';
const {test,expect} = require('@playwright/test');

test('test1', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'PIM' }).click();
  await page.getByText('-- Select --').nth(1).click();
  await page.locator("//div[@role='listbox']//span[text()='Chief Executive Officer']").click();
 /*const liss = await page.$$("//div[@role='listbox']//span");
  for(let lis of liss)
  {
    const fil = await lis.textContent();
    if(fil.includes('Chief Executive Officer'))
    {
       await lis.click();
        break;
    }
  }*/
  await page.waitForTimeout(5000);



});