// Utils/yopmail.ts

import { BrowserContext } from '@playwright/test';

export async function getOTP(context: BrowserContext, email: string) {
  const yopmail = await context.newPage();

  await yopmail.goto('https://yopmail.com/en/');

  // Enter Email Inbox
  await yopmail.locator('#login').fill(email);
  await yopmail.keyboard.press('Enter');

  await yopmail.waitForLoadState('networkidle');
// Wait then refresh inbox
  await yopmail.waitForTimeout(5000);
  await yopmail.locator('#refresh').click();
  await yopmail.waitForTimeout(4000);

  
  // Inbox Frame
  const inboxFrame = yopmail.frameLocator('#ifinbox');
   await inboxFrame.locator('div.m').first().click();



  // Latest Mail Open
  await inboxFrame.locator('div.m').first().click();

  // Mail Body Frame
  const mailFrame = yopmail.frameLocator('#ifmail');

  await mailFrame.locator('body').waitFor();
  

  // Read Mail Body
  const bodyText = await mailFrame.locator('body').textContent();

  // OTP Extract
  const otp = bodyText?.match(/\d{4}/)?.[0] || '';

  await yopmail.close();

  return otp;
}