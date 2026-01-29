import { Page, Locator } from '@playwright/test';

import { readJson } from '../reusableFunctions/readJson';
export class RequestListPage {
    readonly page: Page;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    private playtestCard: Locator;
    readonly moreActionsButton: Locator;
    readonly editButton: Locator;
    readonly deleteButton: Locator;
    readonly duplicateButton: Locator;
    private playtestData: any;

    constructor(page: Page) {

        this.page = page;
        this.searchInput = page.locator("//input[@placeholder='Search playtests']");
        this.searchButton = page.locator("//span[text()='search']");
        //this.playtestCard = page.locator(`//span[text()='${playtestData.playtestName}']`);
        this.moreActionsButton = page.locator("//button[@aria-label='More actions']");
        this.editButton = page.locator("//div[text()='Edit']");
        this.deleteButton = page.locator("//div[text()='Delete']");
        this.duplicateButton = page.locator("//div[text()='Duplicate']");
    }

    async searchPlaytest(playtestName: string): Promise<boolean> {
        const filePath = './test-data/data.json';
        this.playtestData = readJson(filePath);
        await this.searchButton.click();
        await this.searchInput.fill(playtestName);
        await this.page.waitForTimeout(2000);
        await this.page.keyboard.press('Enter');
        await this.page.waitForTimeout(5000);
        this.playtestCard = this.page.locator(`//span[text()='${this.playtestData.playtestName}']`);
        await this.playtestCard.waitFor({ state: 'visible' });
        const isVisible = await this.playtestCard.isVisible();
        return isVisible;
    }

    async clickonPlaytestCard(): Promise<void> {
        await this.playtestCard.click();
    }
    async clickonMoreActionsButton(): Promise<void> {
        await this.moreActionsButton.click();
    }

    async clickonEditButton(): Promise<void> {
        await this.editButton.click();
    }
    async clickonDeleteButton(): Promise<void> {
        await this.deleteButton.click();
    }
    async clickonDuplicateButton(): Promise<void> {
        await this.duplicateButton.click();
    }
}