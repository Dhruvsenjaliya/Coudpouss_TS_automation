// pages/LoginPage.ts
import { BasePage } from "./BasePage";
 
export class LoginPage extends BasePage {
    username = 'input[placeholder="Enter Email"]';
  password = 'input[placeholder="Password"]';
  loginBtn = 'button[type="submit"]';
 
  async login(user: string, pass: string) {
    
    await this.fill(this.username, user);
    await this.fill(this.password, pass);
    await this.click(this.loginBtn);
  }
}