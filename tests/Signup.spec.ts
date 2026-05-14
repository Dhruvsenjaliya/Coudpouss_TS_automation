// tests/Signup.spec.ts

import { test, expect } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';
// import { randomUser } from '../Utils/testData';
import { extractOTP } from '../Utils/otpHelper';
import {
  goToPasswordPage,
  goToProfilePage
} from '../Utils/signupFlow';
import {
  validUser,
  invalidEmails,
  invalidPasswords
} from '../Utils/testData';

test.describe('Signup Module', () => {

  // ==========================================
  // Positive Flow
  // ==========================================
  test('Signup Full Flow with Random Data', async ({ page }) => {

    test.setTimeout(90000);

    const signup = new SignupPage(page);
    // const user = validUser;

    // Open Signup Page
    await signup.openSignup();

 // Listen + trigger together
    const [otpResponse] = await Promise.all([

      page.waitForResponse(response =>
        response.url().includes('start') &&
        response.status() === 200
      ),

      signup.enterEmail(validUser.email)

    ]);

  // Extract OTP
  const otp = await extractOTP(otpResponse);

    // Enter OTP
    await signup.enterOTP(otp);

    // Set Password
    await signup.setPassword(validUser.password);
    await signup.clickNextButton();

await signup.verifyProfilePage();

    // Fill Profile
    await signup.fillProfile(
      validUser.name,
      validUser.mobile,
      validUser.address
    );

    // Verify Home Page
    await signup.verifyHomePage();

  });

  // TC_06 Duplicate Email

test('TC_06 Verify already registered email', async ({ page }) => {

  const signup = new SignupPage(page);

  await signup.openSignup();

  await signup.enterEmail('e38@yopmail.com');

  await expect(signup.duplicateEmailMsg).toBeVisible();

});

// TC_08 Invalid Email

for (const email of invalidEmails) {

  test(`TC_08 Invalid email validation ${email}`, async ({ page }) => {

    const signup = new SignupPage(page);

    await signup.openSignup();

    await signup.enterEmail(email);

    await expect(signup.invalidEmailMsg).toBeVisible();

  });

}
// TC_09 Invalid OTP

test('TC_09 Verify invalid OTP', async ({ page }) => {

  const signup = new SignupPage(page);

  await signup.openSignup();

  await signup.enterEmail(validUser.email);

  await signup.enterOTP('1111');

  await expect(signup.otpRquiredMsg).toBeVisible();

});

// TC_12 Empty OTP

test('TC_12 Verify proceed without OTP', async ({ page }) => {

  const signup = new SignupPage(page);

  await signup.openSignup();

  await signup.enterEmail(validUser.email);

  await signup.verifyOtpBtn.click();

  await expect(page.locator('text=OTP required')).toBeVisible();

});

// TC_13 Invalid Password

for (const password of invalidPasswords) {

  test(`TC_13 Invalid password ${password}`, async ({ page }) => {

    const signup = await goToPasswordPage(page);

    await signup.setPassword(password);

    await signup.clickNextButton();

    await expect(signup.passwordErrorMsg)
      .toBeVisible();

  });

}

// TC_14 Empty Password

test.only('TC_14 Verify empty password validation', async ({ page }) => {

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

  await signup.nextBtn.click();

  await expect(page.locator('text=is required')).toBeVisible();

});

// TC_19 Mobile Field Validation

test('TC_19 Verify mobile field accepts valid number', async ({ page }) => {

  const signup = await goToProfilePage(page);

  const mobileNumber = '9876543210';

await signup.mobile.waitFor({
  state: 'visible'
});

await signup.mobile.fill(mobileNumber);

await expect(signup.mobile)
  .toHaveValue('(987) 654-3210');
});




// TC_20 Duplicate Mobile

test('TC_20 Duplicate mobile', async ({ page }) => {

  const signup = await goToProfilePage(page);

  await signup.fillProfile(
    validUser.name,
    '9876543210',
    validUser.address
  );

  await expect(page.locator('text=Mobile number already in use'))
    .toBeVisible();

});



// TC_21 Empty Mobile

test('TC_21 Verify empty mobile validation', async ({ page }) => {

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

  await signup.setPassword(validUser.password);

  await signup.fillProfile(validUser.name, '', validUser.address);

  await signup.createAccountBtn.click();

  await expect(signup.mobileErrorMsg).toBeVisible();

});

// TC_22 Verify Email Not Editable

test('TC_22 Verify email is not editable after OTP verification', async ({ page }) => {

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

   // Password enter
  await signup.setPassword(validUser.password);

  // Details/Profile screen email verify
  await expect(signup.profileEmail)
    .toHaveValue(validUser.email);

  await expect(signup.emailInput).not.toBeEditable();

});


});