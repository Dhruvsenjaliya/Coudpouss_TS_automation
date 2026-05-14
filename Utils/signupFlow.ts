import { Page } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';
import { extractOTP } from './otpHelper';
import { validUser } from './testData';

export async function goToPasswordPage(page: Page) {

  const signup = new SignupPage(page);

  await signup.openSignup();

  const [otpResponse] = await Promise.all([

    page.waitForResponse(response =>
      response.url().includes('start') &&
      response.status() === 200
    ),

    signup.enterEmail(validUser.email)

  ]);

  const otp = await extractOTP(otpResponse);

  await signup.enterOTP(otp);

  return signup;
}

export async function goToProfilePage(page: Page) {

  const signup = await goToPasswordPage(page);

  await signup.setPassword(validUser.password);

  return signup;
}