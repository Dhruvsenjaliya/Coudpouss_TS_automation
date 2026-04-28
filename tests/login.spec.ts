
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { userData } from '../Utils/testData';

const users = [
  userData.validUser,
  // userData.invalidUser,
  // userData.emptyUser,
  // ...userData.invalidEmails,
  // ...userData.invalidPasswords
];

users.forEach((data, index) => {

  test(`Login Test ${index + 1}`, async ({ page }) => {

    const login = new LoginPage(page);

    await page.goto('https://coudpouss.prometteur.in/login');

    await login.login(data.email, data.password);
    await page.waitForTimeout(1000);

  });

});