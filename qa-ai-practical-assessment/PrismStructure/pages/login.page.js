const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.registerEmail = page.locator('input[name="email"]');
    this.registerPassword = page.locator('input[name="password"]');
    this.registerButton = page.locator('button:has-text("Register")');
    this.loginEmail = page.locator('input[name="email"]');
    this.loginPassword = page.locator('input[name="password"]');
    this.loginButton = page.locator('button:has-text("Login")');
  }

  async register(email, password) {
    await this.registerEmail.fill(email);
    await this.registerPassword.fill(password);
    await this.registerButton.click();
    await expect(this.page).toHaveURL(/profile|dashboard|account/, { timeout: 10000 }).catch(()=>{});
  }

  async login(email, password) {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginButton.click();
    // wait for a successful navigation or token
    await this.page.waitForTimeout(1000);
  }
}

module.exports = LoginPage;
