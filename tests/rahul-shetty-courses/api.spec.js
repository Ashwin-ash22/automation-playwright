import { test, expect } from '@playwright/test';
import { Home } from '../../page/rahul-shetty-courses/home-page';
import { Login } from '../../page/rahul-shetty-courses/login-page';
import { data } from '../../data/data.json';
require('../../page/utility/utility-file');

test('API GET LogRequest', async ({ page, request }) => {
  const homepage = new Home(page);
  await homepage.clickLoginButton();
  const loginpage = new Login(page);
  await loginpage.clickLoginLink();
  await loginpage.clickLoginWithIdAndPasswordLink();
  await page.waitForTimeout(3000);
  await loginpage.insertEmailId(data.rahulShetty.email);
  await loginpage.insertPassword(data.rahulShetty.password);
  await loginpage.clickSignInButton();
  await page.waitForTimeout(19000);
  const responce = await request.get('https://sso.teachable.com/secure/9521/identity/login/finalize');
  expect(responce.status()).toBe(200);
  const text = await responce.text();
  expect(text).toContain('zoro');
  console.log(await responce.json());
});