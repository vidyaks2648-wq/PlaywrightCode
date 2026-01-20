import { Page, Locator } from '@playwright/test';

export class CreatePlaytestPage {
    private page: Page;
    private singleSessionButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.singleSessionButton = this.page.getByText("Single-Session");;
    }

    async clickSingleSessionButton() {
        await this.singleSessionButton.click();
    }

}