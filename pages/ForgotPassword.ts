import { Page, expect } from '@playwright/test';

export class ForgotPassword {
  constructor(private page: Page) {}

  forgotPasswordLink = 'text=Forgot password?';
  emailInput = 'input[placeholder="Enter Email"]';
  continueBtn = 'button:has-text("Continue")';

  otpBox1 = 'input[type="text"] >> nth=0';
  otpBox2 = 'input[type="text"] >> nth=1';
  otpBox3 = 'input[type="text"] >> nth=2';
  otpBox4 = 'input[type="text"] >> nth=3';

  verifyOtpBtn = 'button:has-text("Verify OTP")';

  newPassword = 'input[placeholder="Enter New Password"]';
  confirmPassword = 'input[placeholder="Re-enter New Password"]';

  resetBtn = 'button:has-text("Reset Password")';

  async openForgotPassword() {
    await this.page.click(this.forgotPasswordLink);
  }

  async enterEmail(email: string) {
    await this.page.fill(this.emailInput, email);
  }

  async clickContinue() {
    await this.page.click(this.continueBtn);
  }

  async enterOTP(otp: string) {
    await this.page.fill(this.otpBox1, otp[0]);
    await this.page.fill(this.otpBox2, otp[1]);
    await this.page.fill(this.otpBox3, otp[2]);
    await this.page.fill(this.otpBox4, otp[3]);
  }

  async clickVerifyOTP() {
    await this.page.click(this.verifyOtpBtn);
  }

  async setPassword(pass: string) {
    await this.page.fill(this.newPassword, pass);
    await this.page.fill(this.confirmPassword, pass);
  }

  async clickReset() {
    await this.page.click(this.resetBtn);
  }
}