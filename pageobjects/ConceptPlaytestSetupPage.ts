import { Page, Locator } from '@playwright/test';
export class ConceptPlaytestSetupPage {
    readonly page: Page;
    readonly dropdownListbox: Locator;
    readonly customDateRadioButton: Locator;
    readonly playtestingInstructionTextArea: Locator;
    readonly surveyNoRadioButton: Locator;
    readonly addTaskButton: Locator;
    readonly deleteTaskButon: Locator;
    readonly nextButton: Locator;
    readonly taskNameTextField: Locator;
    readonly taskErrorText: Locator;
    constructor(page: Page) {
        this.page = page;
        this.customDateRadioButton = this.page.locator("(//div[@role='radio'])[2]");
        this.playtestingInstructionTextArea = this.page.getByTestId("textarea-field-textarea");
        this.surveyNoRadioButton = this.page.locator("(//div[@role='radio'])[4]");
        this.addTaskButton = this.page.locator("//button[text()='Task']");
        this.taskNameTextField = this.page.getByPlaceholder("Specify the task");
        this.nextButton = this.page.getByRole('button', { name: 'Next' });
        this.deleteTaskButon = this.page.locator("//button[text()='Delete']");
        this.taskErrorText = this.page.getByText("Minimum 5 characters required.");
    }
    async fillConceptPlaytestSetupDetails(): Promise<void> {
        await this.playtestingInstructionTextArea.fill("Test ConceptGameplay");
        let taskName = "Test Task";
        let numberOfTasks = 3;

        for (let i = 0; i < numberOfTasks; i++) {
            await this.addTaskButton.click();
            if (i == 0) {
                await this.addTaskButton.click();
                await this.taskNameTextField.nth(i).fill("Tes");
                await this.taskErrorText.waitFor({ state: 'visible' });
            }
            await this.taskNameTextField.nth(i).fill(`Test Task ${i + 1}`);
            if (i == numberOfTasks - 1) {
                await this.deleteTaskButon.nth(i).click();
            }
        }
    }
    async clickNextButton(): Promise<void> {
        await this.nextButton.click();
    }
}