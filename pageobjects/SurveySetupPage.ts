import { Page, Locator } from '@playwright/test';
export class SurveySetupPage {
    readonly page: Page;
    readonly surveyInstructionTextArea: Locator;
    readonly nextButton: Locator;
    constructor(page: Page) {
        this.page = page;
        this.surveyInstructionTextArea = page.getByTestId('textarea-field-textarea');
        this.nextButton = page.getByRole('button', { name: 'Next' });
    }

    async fillSurveyInstruction(surveyInstruction: string): Promise<void> {
        await this.surveyInstructionTextArea.fill(surveyInstruction);
    }

    async clickNextButton(): Promise<void> {
        await this.nextButton.click();
    }
}