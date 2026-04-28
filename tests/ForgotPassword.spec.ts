// ============================================
// Auto Fetch OTP From Yopmail using Playwright
// ============================================

// tests/ForgotPassword.spec.ts

import { test, expect } from '@playwright/test';
import { ForgotPassword } from '../pages/ForgotPassword';

test('Forgot Password with Auto OTP', async ({ page, context }) => {

  const forgot = new ForgotPassword(page);

  // ----------------------------------
  // STEP 1: Open App Login Page
  // ----------------------------------
  await page.goto('https://coudpouss.prometteur.in/login');

  // Click forgot password
  await forgot.openForgotPassword();

  // Enter email
  await forgot.enterEmail('e38@yopmail.com');

  // Continue button
  await forgot.clickContinue();

  // ----------------------------------
  // STEP 2: Open Yopmail New Tab
  // ----------------------------------
  const yopmail = await context.newPage();

  await yopmail.goto('https://yopmail.com/en/');

  // Enter mailbox
  await yopmail.fill('#login', 'e38@yopmail.com');

  await yopmail.keyboard.press('Enter');

  // Wait inbox load
  await yopmail.waitForTimeout(3000);

  // Refresh inbox
  await yopmail.click('#refresh');

  await yopmail.waitForTimeout(3000);

  // Open latest mail
  await yopmail.click('text=OTP');

  await yopmail.waitForTimeout(3000);

  // ----------------------------------
  // STEP 3: Read OTP
  // ----------------------------------
    const frame = yopmail.frameLocator('#ifmail');

  const mailText = await frame.locator('body').textContent();

  const otp = mailText?.match(/\d{4}/)?.[0];

  console.log('Copied OTP =', otp);


  // ----------------------------------
  // STEP 4: Back To App
  // ----------------------------------
  await page.bringToFront();

  await forgot.enterOTP(otp!);

  await forgot.clickVerifyOTP();

  // ----------------------------------
  // STEP 5: Reset Password
  // ----------------------------------
  await forgot.setPassword('Test@123');

  await forgot.clickReset();

});