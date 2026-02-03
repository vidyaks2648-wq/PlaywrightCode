import { Page, Locator } from '@playwright/test';
import data from '../test-data/data.json';
import path from 'path';
import * as fs from 'fs';
import { readJson } from '../reusableFunctions/readJson';
import { writeJson } from '../reusableFunctions/readJson';

export class ProjectDetailsPage {
    readonly page: Page;
    readonly projectNameTextField: Locator;
    readonly playtestObjectiveTextArea: Locator;
    readonly androidButton: Locator;
    readonly iosButton: Locator;
    readonly mobileButton: Locator;
    readonly pcButton: Locator;
    readonly portraitButton: Locator;
    readonly landscapeButton: Locator;
    readonly androidSwitch: Locator;
    readonly iosSwitch: Locator;
    readonly androidLinkTextField: Locator;
    readonly iosLinkTextField: Locator;
    readonly pcLinkTextField: Locator;
    readonly gameNameTextField: Locator;
    readonly nextButton: Locator;
    readonly surveyRadioButton: Locator;
    readonly uploadFileButton: Locator;
    readonly gameIconContainer: Locator;
    readonly gameIconImage: Locator;
    readonly gameIconUploadInput: Locator;
    readonly gameGenre: Locator;

    constructor(page: Page) {
        this.page = page;
        this.projectNameTextField = this.page.getByPlaceholder("e.g., Alpha Test - Level 1-3");
        this.playtestObjectiveTextArea = this.page.getByTestId("textarea-field-textarea");
        this.androidButton = this.page.getByRole('button', { name: 'Android' });
        this.iosButton = this.page.getByRole('button', { name: 'iOS' });
        this.mobileButton = this.page.getByTestId('selection-chip-label').filter({ hasText: 'Mobile' });
        this.pcButton = this.page.getByRole('button', { name: 'PC' });
        this.portraitButton = this.page.getByRole('button', { name: 'Portrait' });
        this.landscapeButton = this.page.getByRole('button', { name: 'Landscape' });
        this.androidLinkTextField = this.page.getByPlaceholder("Paste the link").nth(0);
        this.iosLinkTextField = this.page.getByPlaceholder("Paste the link").nth(1);
        this.pcLinkTextField = this.page.getByPlaceholder("Paste the link").nth(0);
        this.gameNameTextField = this.page.getByPlaceholder("Enter game name");
        this.nextButton = this.page.getByRole('button', { name: 'Next' });
        this.surveyRadioButton = this.page.locator("input.sr-only[value='playtesterOnly']");
        this.uploadFileButton = this.page.getByTestId("file-upload");
        this.gameIconContainer = this.page.locator('div[title="Click to upload game icon"]');
        this.gameIconImage = this.gameIconContainer.locator('img');
        this.gameIconUploadInput = this.page.locator('div[title="Click to upload game icon"] input[type="file"]');
        this.gameGenre = this.page.locator("div[aria-label='Select the genre for your game'] div div span");
        this.androidSwitch = this.page.locator("button[role='switch']").nth(0);
        this.iosSwitch = this.page.locator("button[role='switch']").nth(1);
    }

    async fillProjectDetails(playtestingDevice: string, orientation: string, gameLink: string[]) {
        await this.projectNameTextField.fill(this.generateRandomPlayTestName());
        await this.playtestObjectiveTextArea.fill("Test the game");

        switch (playtestingDevice) {
            case "Android":
            case "iOS":
            case "Mobile":
                await this.mobileButton.click();
                break;
            case "PC":
                await this.pcButton.click();
                break;
            default:
                throw new Error(`Invalid playtesting device: ${playtestingDevice}`);
        }
        const isOrientationVisible = await this.portraitButton.isVisible().catch(() => false);

        if (isOrientationVisible) {
            switch (orientation) {
                case "Portrait":
                    await this.portraitButton.click();
                    break;
                case "Landscape":
                    await this.landscapeButton.click();
                    break;
                default:
                    throw new Error(`Invalid orientation: ${orientation}`);
            }
        }

        switch (playtestingDevice) {
            case "Android":
                await this.androidLinkTextField.fill(gameLink[0]);
                await this.waitForGameIconToLoad(playtestingDevice);
                break;
            case "iOS":
                await this.androidSwitch.click();
                await this.iosSwitch.click();
                await this.iosLinkTextField.fill(gameLink[0]);
                await this.waitForGameIconToLoad(playtestingDevice);
                break;
            case "Mobile":
                await this.androidLinkTextField.fill(gameLink[0]);
                await this.iosSwitch.click();
                await this.iosLinkTextField.fill(gameLink[1]);
                await this.waitForGameIconToLoad(playtestingDevice);
                break;
            case "PC":
                await this.pcButton.click();
                break;
            default:
                throw new Error(`Invalid playtesting device: ${playtestingDevice}`);
        }



        // This method is used to upload the game icon
        // await this.uploadGameIcon("candyCrush.png");


        // await this.linkTextField.fill(gameLink);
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
        await this.nextButton.click();

    }

    async fillProjectDetailsForSurveyOnly(platforms: string[]): Promise<void> {
        await this.projectNameTextField.fill(this.generateRandomPlayTestName());
        await this.playtestObjectiveTextArea.fill("Test the game");
        for (const platform of platforms) {
            switch (platform) {
                case "Android":
                    await this.androidButton.click();
                    break;
                case "iOS":
                    await this.iosButton.click();
                    break;
                case "PC":
                    await this.pcButton.click();
                    break;
            }
            await this.gameNameTextField.fill(this.generateRandomGameName());
            await this.uploadGameIcon("candyCrush.png");
        }
        await this.nextButton.waitFor({ state: 'visible' });
        await this.nextButton.click();
    }

    async fillProjectDetailsForConceptTest(platforms: string[], docLink: string, orientation: string): Promise<void> {
        await this.projectNameTextField.fill(this.generateRandomPlayTestName());
        await this.playtestObjectiveTextArea.fill("Test the game");
        for (const platform of platforms) {
            switch (platform) {
                case "Android":
                    await this.androidButton.click();
                    break;

                case "iOS":
                    await this.iosButton.click();
                    break;
                case "PC":
                    await this.pcButton.click();
                    break;
            }
            await this.androidLinkTextField.fill(docLink);
            await this.gameNameTextField.fill(this.generateRandomGameName());
            await this.uploadGameIcon("candyCrush.png");
        }
        if (orientation == "Portrait") {
            await this.portraitButton.click();
        } else if (orientation == "Landscape") {
            await this.landscapeButton.click();
        }
        await this.nextButton.waitFor({ state: 'visible' });
        await this.nextButton.click();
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


        // Step 1: Read JSON file
        const filePath = './test-data/data.json';
        const data = readJson(filePath);

        // Step 2: Update value
        const timestamp = `${dd}-${mm}-${yy}-${hh}-${minutes}-${seconds}-${ampm}`;
        data.playtestName = `${prefix}-${timestamp}`;

        // Step 3: Write back to file
        writeJson(filePath, data);



        return `${prefix}-${timestamp}`;
    }

    async waitForGameIconToLoad(playtestingDevice: string): Promise<void> {
        if (playtestingDevice === "Android" || playtestingDevice === "iOS" || playtestingDevice === "Mobile") {
            await this.gameIconContainer.scrollIntoViewIfNeeded();
            await this.gameIconImage.waitFor({ state: 'visible' });
            await this.gameIconImage.evaluate((img: HTMLImageElement) => {
                return new Promise((resolve) => {
                    if (img.complete) {
                        resolve(true);
                    } else {
                        img.onload = () => resolve(true);
                        img.onerror = () => resolve(false);
                    }
                });
            });
        }
    }

    async uploadGameIcon(imageName: string): Promise<void> {
        // Upload game icon
        const imagePath = path.join(process.cwd(), 'test-data', imageName);
        await this.gameIconUploadInput.waitFor({ state: 'attached' });
        await this.gameIconUploadInput.setInputFiles(imagePath);
    }

}