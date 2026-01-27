import { Page, Locator } from '@playwright/test';

export class Navbar{
    readonly page: Page;
    readonly workspaces:Locator;
    readonly playtests:Locator;
    readonly creditWallet:Locator;
    readonly notifications:Locator;
    readonly help:Locator;
    readonly profile:Locator;

    constructor(page: Page) {
        this.page = page;
        this.workspaces = this.page.locator("//button[@data-tour-item='step_1']");
        this.creditWallet = this.page.locator("//button[@data-tour-item='step_3']");
        this.notifications = this.page.locator("//button[text()='notifications']");
        this.help = this.page.locator("//span[text()='help']");
        this.profile = this.page.locator("div[class='flex items-center justify-center w-7 h-7']");
        this.playtests = this.page.locator("//button[@data-tour-item='step_2']");
    }

    async clickWorkspaces(): Promise<void> {
        await this.workspaces.click();
    }
    async clickCreditWallet(): Promise<void> {
        await this.creditWallet.click();
    }
    async clickNotifications(): Promise<void> {
        await this.notifications.click();
    }
    async clickHelp(): Promise<void> {
        await this.help.click();
    }
    async clickProfile(): Promise<void> {
        await this.profile.click();
    }
    async clickPlaytests(): Promise<void> {
        await this.playtests.click();
    }
}