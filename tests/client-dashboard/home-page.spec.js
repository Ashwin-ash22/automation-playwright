import { test, expect } from '@playwright/test';
import { RahulShetty } from '../../page/rahul-shetty-academy/home-page';
import { Home } from '../../page/client-dashboard/home-page';
import { Login } from '../../page/client-dashboard/login-page';
import { PracticeApps } from '../../page/rahul-shetty-academy/practice-apps-page';
import { data } from '../../data/data.json';  
require('../../page/utility/utility-file')

test.only('Login to Home page @login', async ({ page, context }) => {
  const rahulshettypage = new RahulShetty(page);
  await rahulshettypage.clickL1NavigationButton('Practice Apps');
  await rahulshettypage.verifyUrl(data.url.practiceApps, 'Practice Apps Page');

  const practiceappspage = new PracticeApps(page);
  await practiceappspage.clickStartPracticingButton(); 
  await practiceappspage.insertName(data.clientdashboard.name); 
  await practiceappspage.insertEmail(data.clientdashboard.email); 
  const pagePromise = context.waitForEvent("page"); 
  await practiceappspage.clickVerifyButton(); 
  const newPage = await pagePromise; 
  await newPage.waitForLoadState(); 

  const loginpage = new Login(newPage);
  await loginpage.insertEmail(data.clientdashboard.email);  
  await loginpage.insertPassword(data.clientdashboard.password);  
  await loginpage.clickLoginButton(); 
}); 