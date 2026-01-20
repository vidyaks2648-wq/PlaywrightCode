import { Page, Locator } from '@playwright/test';

export class DashboardPage {

    private page: Page;
    private ftuePopupCloseButton: Locator;
    private newPlaytestButton: Locator;
    private tellUsWhatYouDoCloseButton: Locator;
    private gameDesignerButton: Locator;
    private tellUsWhatYouDoSaveButton: Locator;
    private tellUsWhatYouDoContinueButton: Locator;
    private ftueBannerCloseButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.ftuePopupCloseButton = page.getByText("close").nth(1);
        // this.newPlaytestButton = page.getByText("New Playtest");
        this.newPlaytestButton = page.getByRole('button', { name: 'add New Playtest' })
        this.tellUsWhatYouDoCloseButton = page.getByTestId("modal-close");
        this.gameDesignerButton = page.getByRole('button', { name: 'Game Designer' });
        this.tellUsWhatYouDoSaveButton = page.getByRole('button', { name: 'Save' });
        this.tellUsWhatYouDoContinueButton = page.getByRole('button', { name: 'Continue' });
        this.ftueBannerCloseButton = page.getByText('Close').nth(1);
    }

    async clickNewPlaytestButton() {
        // Wait for and close FTUE popup if visible
        try {
            await this.ftuePopupCloseButton.waitFor({ state: 'visible', timeout: 3000 });
            await this.ftuePopupCloseButton.click();
        } catch (e) {
            console.log("FTUE popup not visible");
        }
        
        // await this.page.pause();
        
        // Wait for and close "Tell us what you do" popup if visible
        try {
            await this.gameDesignerButton.waitFor({ state: 'visible', timeout: 3000 });
            await this.gameDesignerButton.click();
            await this.tellUsWhatYouDoSaveButton.click();
            await this.tellUsWhatYouDoContinueButton.click();
            await this.ftueBannerCloseButton.click();
        } catch (e) {
           console.log("'Tell us what you do' popup is not visible");
        }
        
        // await this.page.pause();
        await this.newPlaytestButton.click();   
    }
    
}