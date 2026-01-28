import { Page, Locator } from '@playwright/test';

import data from '../test-data/data.json';
export class RequestListPage {
    readonly page: Page;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly playtestCard: Locator;
    readonly moreActionsButton: Locator;
    readonly editButton: Locator;
    readonly deleteButton: Locator;
    readonly duplicateButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchInput = page.locator("//input[@placeholder='Search playtests']");
        this.searchButton = page.locator("//span[text()='search']");
        this.playtestCard = page.locator("//span[text()='" + data.playtestName + "']");
        this.moreActionsButton = page.locator("//button[@aria-label='More actions']");
        this.editButton = page.locator("//div[text()='Edit']");
        this.deleteButton = page.locator("//div[text()='Delete']");
        this.duplicateButton = page.locator("//div[text()='Duplicate']");
    }

    async searchPlaytest(playtestName: string): Promise<boolean> {
        await this.searchButton.click();
        await this.searchInput.fill(playtestName);
        await this.page.waitForTimeout(1000);
        await this.page.keyboard.press('Enter');
        await this.page.waitForTimeout(1000);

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