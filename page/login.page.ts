import { type Page, type Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor (page: Page) {
        this.page = page;
        this.usernameInput = this.page.locator('#username');
        this.passwordInput = this.page.locator('#password');
        this.loginButton = this.page.locator('#login-btn');
    }

    // Methods
    async enterUsername (username: string) {
        await this.usernameInput.fill(username);
    }

    /**
     * @description This method enters the password bla bla bla
     * @param password The password to enter
     */
    async enterPassword (password: string) {
        await this.passwordInput.fill(password);
    }

    async clickLoginButton () {
        await this.loginButton.click();
    }

    async login (username: string, password: string) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

}