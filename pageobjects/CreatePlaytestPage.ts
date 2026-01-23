import { Page, Locator } from '@playwright/test';

export class CreatePlaytestPage {
    private page: Page;
    private singleSessionButton: Locator;
    private longitudinalButton: Locator;
    private multiSessionButton: Locator;
    private surveyButton: Locator;
    private conceptButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.singleSessionButton = this.page.getByText("Single-Session");
        this.longitudinalButton = this.page.getByText("Longitudinal");
        this.multiSessionButton = this.page.getByText("Multi-Session");
        this.surveyButton = this.page.getByText("Survey");
        this.conceptButton = this.page.getByText("Concept Test");
    }

    async clickSingleSessionButton() {
        await this.singleSessionButton.click();
    }

    async clickLongitudinalButton() {
        await this.longitudinalButton.click();
    }

    async clickMultiSessionButton() {
        await this.multiSessionButton.click();
    }

    async clickSurveyButton() {
        await this.surveyButton.click();
    }
    
    async clickConceptButton() {
        await this.conceptButton.click();
    }



}