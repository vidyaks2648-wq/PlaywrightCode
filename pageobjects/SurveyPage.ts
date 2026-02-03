import { Page, Locator } from '@playwright/test';
export class SurveyPage {
    readonly page: Page;
    readonly surveyFormField: Locator;
    readonly uploadButton: Locator;
    readonly finishButton: Locator;
    constructor(page: Page) {
        this.page = page;
        this.surveyFormField = page.getByTestId('input-field-input');
        this.uploadButton = page.locator("button[data-testid='file-upload-upload-link']");
        this.finishButton = page.getByRole('button', { name: 'Finish' });
    }

    async fillSurveyForm(surveyForm: string): Promise<void> {
        await this.surveyFormField.fill(surveyForm);
    }

    async clickUploadButton(filepath: string): Promise<void> {
        // Click the upload button to reveal/trigger the file input
        await this.page.click("button[data-testid='file-upload-upload-link']");

        // Target the actual input[type=file] element
        const fileInput = this.page.locator("input[type='file']");
        await fileInput.setInputFiles(filepath);
    }

    async clickFinishButton(): Promise<void> {
        await this.finishButton.click();
    }
}