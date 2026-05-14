// pages/SignupPage.ts

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class SignupPage extends BasePage {
  signUpLink: Locator;
  seekerBtn: Locator;

  emailInput: Locator;
  sendOtpBtn: Locator;

  otpBoxes: Locator;
  verifyOtpBtn: Locator;

  password: Locator;
  confirmPassword: Locator;
  nextBtn: Locator;

  fullName: Locator;
  mobile: Locator;
  profileEmail: Locator;
  address: Locator;
  createAccountBtn: Locator;

  invalidOtpMsg : Locator;
  otpRquiredMsg : Locator;
  invalidEmailMsg: Locator;
  passwordErrorMsg: Locator;
  mobileErrorMsg: Locator;
  duplicateEmailMsg: Locator;
  

  constructor(page: Page) {
    super(page);
    this.signUpLink = page.locator('text=Sign up');
    this.seekerBtn = page.locator('text=Sign up as Seeker');

    this.emailInput = page.locator('input[placeholder="Enter Email"]');
    this.sendOtpBtn = page.locator('button:has-text("Continue")');

    this.otpBoxes = page.locator('input[maxlength="1"]');
    this.verifyOtpBtn = page.locator('button:has-text("Verify OTP")');

    this.password = page.locator('input[placeholder="Enter Password"]');
    this.confirmPassword = page.locator('input[placeholder="Re-enter Password"]');
    this.nextBtn = page.locator('button:has-text("Next")');

    this.fullName = page.locator('input[placeholder="Enter Full Name"]');
    this.mobile = page.locator('input[placeholder="Enter Mobile No."]');
    this.profileEmail = page.locator('input[type="email"]');
    this.address = page.locator('textarea[placeholder="Enter Address"]');
    this.createAccountBtn = page.locator('button:has-text("Create Account")');
    this.invalidOtpMsg = page.locator('text=Invalid OTP');
    this.otpRquiredMsg = page.locator('text=OTP required');
    
    this.invalidEmailMsg = page.locator('text=Enter valid email');
    this.passwordErrorMsg = page.locator('text=Password length must be between 8 and 12 characters and include uppercase, lowercase, number, and special character.');
    this.mobileErrorMsg = page.locator('text=Mobile number is required');
    this.duplicateEmailMsg = page.locator('text=already registered');
   
  }

  // ---------- Methods ----------

  async openSignup() {
    await this.page.goto('/login');

    await this.signUpLink.click();
    await this.seekerBtn.click();
  }

  async enterEmail(email: string) {
    await this.emailInput.fill(email);
    await this.sendOtpBtn.click();
  }

  async enterOTP(otp: string) {
    await this.otpBoxes.first().waitFor({ state: 'visible' });

    for (let i = 0; i < otp.length; i++) {
      await this.otpBoxes.nth(i).fill(otp[i]);
    }

    await this.verifyOtpBtn.click();

    // wait for password page load
    await this.password.waitFor({state: 'visible'});
  }

  async setPassword(pass: string) {

  await this.password.waitFor({ state: 'visible' });

  await this.password.fill(pass);

  await this.confirmPassword.fill(pass);

   await Promise.all([

    this.page.waitForLoadState('networkidle'),

    this.nextBtn.click()

  ]);

  await this.fullName.waitFor({
    state: 'visible',
    timeout: 15000
  });

}

async clickNextButton() {

  await this.nextBtn.click();

}

async verifyProfilePage() {

  await expect(this.fullName).toBeVisible({
    timeout: 15000
  });

}

  async fillProfile(name: string, mobile: string, address: string) {
    await this.fullName.waitFor({state: 'visible'});

    await this.page.waitForLoadState('networkidle');

      await this.fullName.click();
  await this.fullName.clear();
  await this.fullName.type(name, { delay: 100 });
  await this.fullName.press('Tab');

  
    await this.mobile.fill(mobile);
    await this.address.fill(address);

    await this.createAccountBtn.click();
  }

 async verifyHomePage() {

  await expect(this.page).toHaveURL(/home/, {
    timeout: 20000
  });

  await expect(
    this.page.locator('text=Home Services At Your Doorstep')
  ).toBeVisible();

}
}

