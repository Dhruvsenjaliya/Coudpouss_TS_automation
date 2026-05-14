// pages/BasePage.ts
import { Locator, Page, expect } from "@playwright/test";
 
export class BasePage {
  constructor(public page: Page) {}
 
  async click(locator: string) {
    await this.page.locator(locator).waitFor({ state: "visible" });
    await this.page.locator(locator).click();
  }
  
 
  async fill(locator: string, value: string) {
   await this.page.locator(locator).fill(value);
  }
 
  async getText(locator: string) {
   return await this.page.locator(locator).textContent();
  }

  async verifyVisible(locator: Locator) {
    await expect(locator).toBeVisible();
  }
  
 
}
