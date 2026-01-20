import { Page, Locator } from '@playwright/test';

export class LoginPage {   
    private page: Page;
    private gameDevLink: Locator;
    private emailField: Locator;
    private testLoginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.gameDevLink = page.getByText("We’re Game Developer");
        this.emailField = page.locator('input[placeholder="Email"]');
        this.testLoginButton = page.getByText("Test Login");
    }

    async clickGameDevLink() {
        await this.gameDevLink.click();
    }

    async useTestLogin(email: string) {
        await this.emailField.fill(email);
        await this.testLoginButton.click();
    }
}