// tests/Signup.spec.ts

import { test } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';
import { randomUser } from '../Utils/testData';

test('Signup Full Flow with Random Data', async ({ page }) => {

  test.setTimeout(90000);

  const signup = new SignupPage(page);
  const user = randomUser();

  // Open Signup Page
  await signup.openSignup();

  // ----------- Capture OTP API Response -----------
  const otpResponsePromise = page.waitForResponse(response =>
    response.url().includes('start?lang=en') &&
    response.status() === 200
  );

  // Enter Email + Continue
  await signup.enterEmail(user.email);

  // Get OTP from API response
  const otpResponse = await otpResponsePromise;
  const responseBody = await otpResponse.json();

  const otp = responseBody.data?.otp;
  if (!otp) {
    throw new Error('OTP not found in API response');
  }
  
  console.log('OTP:', otp);

  // ----------- Enter OTP -----------
  await signup.enterOTP(otp);

  // ----------- Password -----------
  await signup.setPassword(user.password);

  // ----------- Fill Profile -----------
  await signup.fillProfile(
    user.name,
    user.mobile,
    user.address
  );

  // ----------- Verify Home Page -----------
  await signup.verifyHomePage();

});