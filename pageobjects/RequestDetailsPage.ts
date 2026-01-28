import { Page, Locator } from '@playwright/test';

export class RequestDetailsPage {
    readonly page: Page;
    readonly requestTitle: Locator;

    constructor(page: Page) {
        this.page = page;
        this.requestTitle = page.locator("//h1[text()='Request Details']");
    }
}
