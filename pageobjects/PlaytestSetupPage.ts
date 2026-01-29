import { Page, Locator } from '@playwright/test';

export class PlaytestSetupPage {
    readonly page: Page;
    readonly gameplayDurationDropdown: Locator;
    readonly dropdownListbox: Locator;
    readonly customDateRadioButton: Locator;
    readonly playtestingInstructionTextArea: Locator;
    readonly surveyNoRadioButton: Locator;
    readonly enableVoiceRecordingToggle: Locator;
    readonly nextButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.gameplayDurationDropdown = this.page.locator("//span[text()='15 mins']");
        this.dropdownListbox = this.page.locator('//select[@class="sr-only"]');
        this.customDateRadioButton = this.page.locator("(//div[@role='radio'])[2]");
        this.playtestingInstructionTextArea = this.page.getByTestId("textarea-field-textarea"); 
        this.surveyNoRadioButton = this.page.locator("(//div[@role='radio'])[4]");
        this.enableVoiceRecordingToggle = this.page.locator("button[role='switch']");
        this.nextButton = this.page.getByRole('button', { name: 'Next' });  
    }

      /**
     * Fills playtest setup details with random duration selection
     */
      async fillPlaytestSetupDetails(surveyNeeded: boolean, voiceRecordingNeeded: boolean): Promise<void> {
        
        // Randomly select a gameplay duration
        await this.selectRandomGameplayDuration();
        // await this.customDateRadioButton.click();
        if(!surveyNeeded){
        await this.surveyNoRadioButton.click();
        }
        if(!voiceRecordingNeeded){
            await this.enableVoiceRecordingToggle.click({force: true});
        }

        await this.playtestingInstructionTextArea.fill("Test the game");
        
        await this.nextButton.click();
        // await this.page.pause();
    }

    /**
     * Selects a value from the GamePlay Duration dropdown
     * @param duration - The duration value to select (e.g., "05 mins", "10 mins", etc.)
     */
    async selectGameplayDuration(duration: string): Promise<void> {
        // Click the combobox to open the dropdown
        await this.gameplayDurationDropdown.click();
        
        // Wait for the dropdown to appear and select the option by text
        await this.dropdownListbox.waitFor({ state: 'visible' });
        await this.dropdownListbox.getByText(duration, { exact: true }).click();
    }

    /**
     * Randomly selects a duration from the GamePlay Duration dropdown
     * Gets all available options dynamically and selects one randomly
     */
    async selectRandomGameplayDuration(): Promise<string> {
        await this.gameplayDurationDropdown.waitFor({ state: 'visible', timeout: 10000 });
        // Click the combobox to open the dropdown
        await this.gameplayDurationDropdown.click({force:true});
        
        // Wait for the dropdown to appear
        await this.dropdownListbox.waitFor({ state: 'visible' });
        
        // // Get all available option divs (divs with cursor-pointer class)
        // const options = await this.dropdownListbox.locator('option').all();
        
        // if (options.length === 0) {
        //     throw new Error('No duration options found in the dropdown');
        // }
        
        // // Select a random option
        // const randomIndex = Math.floor(Math.random() * options.length);
        // const selectedOption = options[randomIndex];
        
        // // Get the duration text from the selected option
        // const durationText = await selectedOption.first().textContent();
        
        // await selectedOption.click();

        let duration =["5","10","15","20","30","45","60"];
        let randomDuration = duration[Math.floor(Math.random() * duration.length)];
        await this.dropdownListbox.selectOption({value: randomDuration});
        
        return randomDuration;
    }

    /**
     * Randomly selects a duration from a predefined list
     */
    async selectRandomGameplayDurationFromList(durations: string[] = ["05 mins", "10 mins", "15 mins", "20 mins", "30 mins", "45 mins", "60 mins"]): Promise<string> {
        const randomDuration = durations[Math.floor(Math.random() * durations.length)];
        await this.selectGameplayDuration(randomDuration);
        return randomDuration;
    }

}