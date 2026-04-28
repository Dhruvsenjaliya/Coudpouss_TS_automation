// pages/SignupPage.ts

import { Page, Locator, expect } from '@playwright/test';

export class SignupPage {
  signUpLink: Locator;
  elderBtn: Locator;

  emailInput: Locator;
  sendOtpBtn: Locator;

  otpBoxes: Locator;
  verifyOtpBtn: Locator;

  password: Locator;
  confirmPassword: Locator;
  nextBtn: Locator;

  fullName: Locator;
  mobile: Locator;
  address: Locator;
  createAccountBtn: Locator;

  constructor(private page: Page) {
    this.signUpLink = page.locator('text=Sign up');
    this.elderBtn = page.locator('text=Sign up as Elder');

    this.emailInput = page.locator('input[placeholder="Enter Email"]');
    this.sendOtpBtn = page.locator('button:has-text("Continue")');

    this.otpBoxes = page.locator('input[type="text"]');
    this.verifyOtpBtn = page.locator('button:has-text("Verify OTP")');

    this.password = page.locator('input[placeholder="Enter Password"]');
    this.confirmPassword = page.locator('input[placeholder="Re-enter Password"]');
    this.nextBtn = page.locator('button:has-text("Next")');

    this.fullName = page.locator('input[placeholder="Enter Full Name"]');
    this.mobile = page.locator('input[placeholder="Enter Mobile No."]');
    this.address = page.locator('textarea[placeholder="Enter Address"]');
    this.createAccountBtn = page.locator('button:has-text("Create Account")');
  }

  // ---------- Methods ----------

  async openSignup() {
    await this.page.goto('https://coudpouss.prometteur.in/login');

    await this.signUpLink.waitFor({ state: 'visible' });
    await this.signUpLink.click();

    await this.elderBtn.waitFor({ state: 'visible' });
    await this.elderBtn.click();
  }

  async enterEmail(email: string) {
    await this.emailInput.waitFor({ state: 'visible' });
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
    await this.password.waitFor({
      state: 'visible',
      timeout: 15000
    });
  }

  async setPassword(pass: string) {
    await this.password.waitFor({ state: 'visible' });

    await this.password.fill(pass);
    await this.confirmPassword.fill(pass);

    await this.nextBtn.click();

    // wait for profile page
    await this.fullName.waitFor({
      state: 'visible',
      timeout: 15000
    });
  }

  async fillProfile(name: string, mobile: string, address: string) {
    await this.fullName.waitFor({
      state: 'visible',
      timeout: 15000
    });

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
      timeout: 15000
    });
  }
}