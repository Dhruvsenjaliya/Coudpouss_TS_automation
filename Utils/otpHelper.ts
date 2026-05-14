import { Response } from '@playwright/test';

export async function extractOTP(response: Response) {

  const responseBody = await response.json();

  const otp = responseBody?.data?.otp;

  if (!otp) {
    throw new Error('OTP not found in response');
  }

  console.log(`Captured OTP: ${otp}`);

  return otp;

}