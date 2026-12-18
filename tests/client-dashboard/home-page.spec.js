import { test, expect } from '@playwright/test';
import { Home } from '../../page/client-dashboard/home-page';
import { Login } from '../../page/rahul-shetty-courses/login-page';
import { data } from '../../data/data.json';
import { navigateToUrl } from '../../page/utility/utility-file'
// require('../../page/utility/utility-file')

test.beforeEach(async ({ page }) => {
    await navigateToUrl(page, "RahulShetty_LaunchSite", data.url.courses)
});

test('Login in Home page', async ({ page }) => {
  await page.goto('https://courses.rahulshettyacademy.com/');
  await page.getByRole("link", { name: "Sign Up" }).click();
  await page.locator("(//a[text()='Log in'])").click();
  await page.locator("//a[@class='loginPasswordBtn']").click();
  await page.waitForTimeout(7000);
  await page.locator("//input[@id='email']").fill("zoro@yopmail.com");
  await page.locator("//input[@id='password']").fill("Zoro@22");
  await page.locator("//input[@value='Log in']").click();
});

test('Login in Home page (Page Object)', async ({ page }) => {
  const homepage = new Home(page);
  await homepage.clickLoginButton();
  const loginpage = new Login(page);
  await loginpage.clickLoginLink();
  await loginpage.clickLoginWithIdAndPasswordLink();
  await page.waitForTimeout(3000);
  await loginpage.insertEmailId(data.rahulShetty.email);
  await loginpage.insertPassword(data.rahulShetty.password);
  // await loginpage.clickSignInButton();
  // await homepage.verifyProfileIcon();
});

test('SignUp in Home page (Page Object) @ash', async ({ page, context }) => {
  const homepage = new Home(page);
  await homepage.clickLoginButton();
  const loginpage = new Login(page);
  await page.waitForTimeout(3000);
  await loginpage.insertName(data.rahulShetty.name);
  await loginpage.createAccountWithUniqueEmail(context);
  await page.waitForTimeout(7000);
  await homepage.verifyProfileIcon();
});

test('Validating the L1 Navigation @ash', async ({ page, context }) => {
  const homepage = new Home(page);
  await homepage.clickLoginButton();
  const loginpage = new Login(page);
  await page.waitForTimeout(3000);
  await loginpage.insertName(data.rahulShetty.name);
  await loginpage.createAccountWithUniqueEmail(context);
  await homepage.verifyProfileIcon();
  await homepage.clickL1NavigationButton('Browse products');
  await homepage.verifyUrl(data.url.browseProducts, 'Browse products Page');
  // await page.goBack(); 
  await homepage.clickL1NavigationButton('Home');
  await homepage.verifyUrl(data.url.home, 'Home Page');
  await page.goBack(); 
  await homepage.clickL1NavigationButton('Lifetime Access');
  await homepage.verifyUrl(data.url.lifetimeAccess, ' Lifetime Access Page');
  await page.goBack(); 
  await homepage.clickL1NavigationButton('Mentorship');
  await homepage.verifyUrl(data.url.mentorship, 'Mentorship Page');
  await page.goBack(); 
  await homepage.clickL1NavigationButton('Consulting');
  await homepage.verifyUrl(data.url.consulting, 'Consulting Page');
  await page.goBack(); 
  await homepage.clickL1NavigationButton('My dashboard');
  await homepage.verifyUrl(data.url.myDashboard, 'My dashboard Page');
});