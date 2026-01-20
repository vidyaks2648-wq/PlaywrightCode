import { Page, Locator } from '@playwright/test';

export class ProjectDetailsPage {
    private page: Page;
    private projectNameTextField: Locator;
    private playtestObjectiveTextArea: Locator;
    private AndroidButton: Locator;
    private iOSButton: Locator;
    private PCButton: Locator;
    private PortraitButton: Locator;
    private LandscapeButton: Locator;
    private linkTextField: Locator;
    private gameNameTextField: Locator;
    private nextButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.projectNameTextField = this.page.getByPlaceholder("e.g., Alpha Test - Level 1-3");
        this.playtestObjectiveTextArea = this.page.getByTestId("textarea-field-textarea");
        this.AndroidButton = this.page.getByRole('button', { name: 'Android' });
        this.iOSButton = this.page.getByRole('button', { name: 'iOS' });
        this.PCButton = this.page.getByRole('button', { name: 'PC' });
        this.PortraitButton = this.page.getByRole('button', { name: 'Portrait' });
        this.LandscapeButton = this.page.getByRole('button', { name: 'Landscape' });
        this.linkTextField = this.page.getByPlaceholder("Paste the link");
        this.gameNameTextField = this.page.getByPlaceholder("Enter game name");
        this.nextButton = this.page.getByRole('button', { name: 'Next' });  
    }

    async fillProjectDetails(playtestingDevice: string, orientation: string) {
        await this.projectNameTextField.fill(this.generateRandomPlayTestName());
        await this.playtestObjectiveTextArea.fill("Test the game");

        switch(playtestingDevice) {
            case "Android":
                await this.AndroidButton.click();
                break;
            case "iOS":
                await this.iOSButton.click();
                break;
            case "PC":
                await this.PCButton.click();
                break;
            default:
                throw new Error(`Invalid playtesting device: ${playtestingDevice}`);
        }
        const isOrientationVisible = await this.PortraitButton.isVisible().catch(() => false);

        if (isOrientationVisible) {
            switch (orientation) {
                case "Portrait":
                    await this.PortraitButton.click();
                    break;
                case "Landscape":
                    await this.LandscapeButton.click();
                    break;
                default:
                    throw new Error(`Invalid orientation: ${orientation}`);
                }
            }

        await this.linkTextField.fill("https://play.google.com/store/apps/details?id=com.ludo.king&hl=en_IN");
        await this.nextButton.waitFor({ state: 'visible' });
        await this.nextButton.click({delay: 5000});
        // await this.page.pause();
    }

    generateRandomGameName(prefix: string = "game"): string {
        const randomStr = Math.random().toString(36).substring(2, 10);
        return `${prefix}-${randomStr}`;
    }

    generateRandomPlayTestName(prefix: string = "SingleSession-AutomationPT"): string {
        const randomStr = Math.random().toString(36).substring(2, 10);
        return `${prefix}-${randomStr}`;
    }

}