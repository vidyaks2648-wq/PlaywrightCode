import { Page, Locator } from '@playwright/test';
import data from '../test-data/data.json';

export class ProjectDetailsPage {
    readonly page: Page;
    readonly projectNameTextField: Locator;
    readonly playtestObjectiveTextArea: Locator;
    readonly AndroidButton: Locator;
    readonly iOSButton: Locator;
    readonly PCButton: Locator;
    readonly PortraitButton: Locator;
    readonly LandscapeButton: Locator;
    readonly linkTextField: Locator;
    readonly gameNameTextField: Locator;
    readonly nextButton: Locator;
    readonly surveyRadioButton: Locator;
    readonly uplaodFileButton: Locator;
    readonly gameGenre:Locator;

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
        this.surveyRadioButton = this.page.locator("input.sr-only[value='playtesterOnly']");
        this.uplaodFileButton = this.page.getByTestId("file-upload");
        this.gameGenre = this.page.locator("div[aria-label='Select the genre for your game'] div div span");
    }

    async fillProjectDetails(playtestingDevice: string, orientation: string,gameLink:string) {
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
        



        await this.linkTextField.fill(gameLink);
        //var gameName = await this.gameNameTextField.getAttribute("value");
        // if(playtestingDevice == "Android" && orientation == "Portrait" && gameName == "Subway Surfers"){
        //     await this.nextButton.waitFor({ state: 'visible' });
        //     await this.nextButton.click({delay: 5000});
        // }else if(playtestingDevice == "iOS" && orientation == "Portrait" && gameName == "Subway Surfers"){
        //     await this.nextButton.waitFor({ state: 'visible' });
        //     await this.nextButton.click({delay: 5000});
        // }
        // else if(playtestingDevice == "Android" && orientation == "Landscape" && gameName == "Vector"){
        //     await this.nextButton.waitFor({ state: 'visible' });
        //     await this.nextButton.click({delay: 5000});
        // }
        // else if(playtestingDevice == "iOS" && orientation == "Landscape" && gameName == "Hill Climb Racing"){
        //     await this.nextButton.waitFor({ state: 'visible' });
        //     await this.nextButton.click({delay: 5000});
        // }
        // else if(playtestingDevice == "PC" ){
        //     await this.nextButton.waitFor({ state: 'visible' });
        //     await this.nextButton.click({delay: 5000});
        // }

        await this.nextButton.waitFor({ state: 'visible' });
        await this.nextButton.click({delay: 5000});

        
        // await this.page.pause();
    }

    generateRandomGameName(prefix: string = "game"): string {
        const randomStr = Math.random().toString(36).substring(2, 10);
        return `${prefix}-${randomStr}`;
    }

    generateRandomPlayTestName(prefix: string = "SingleSession-AutomationPT"): string {
        const now = new Date();
    
        // Extract parts
        const dd = String(now.getDate()).padStart(2, '0');
        const mm = String(now.getMonth() + 1).padStart(2, '0'); // Months are 0-based
        const yy = String(now.getFullYear()).slice(-2);
    
        let hours = now.getHours();
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
    
        // AM/PM logic
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // Convert 0 to 12
        const hh = String(hours).padStart(2, '0');
    
        // Final timestamp
        const timestamp = `${dd}-${mm}-${yy}-${hh}-${minutes}-${seconds}-${ampm}`;
        data.playtestName = `${prefix}-${timestamp}`;
    
        return `${prefix}-${timestamp}`;
    }

}