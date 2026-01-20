import { Page, Locator } from '@playwright/test';

export class PlaytestSetupPage {
    private page: Page;
    private gameplayDurationDropdown: Locator;
    private dropdownListbox: Locator;
    private customDateRadioButton: Locator;
    private playtestingInstructionTextArea: Locator;
    private surveyNoRadioButton: Locator;
    private nextButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.gameplayDurationDropdown = this.page.getByRole('combobox', { name: 'GamePlay Duration' });
        this.dropdownListbox = this.page.locator('div.absolute.z-50.w-full.mt-1.bg-surface-bg-primary');
        this.customDateRadioButton = this.page.locator("(//div[@role='radio'])[2]");
        this.playtestingInstructionTextArea = this.page.getByTestId("textarea-field-textarea"); 
        this.surveyNoRadioButton = this.page.locator("(//div[@role='radio'])[4]");
        this.nextButton = this.page.getByRole('button', { name: 'Next' });  
    }

      /**
     * Fills playtest setup details with random duration selection
     */
      async fillPlaytestSetupDetails(): Promise<void> {
        
        // Randomly select a gameplay duration
        await this.selectRandomGameplayDuration();
        // await this.customDateRadioButton.click();
        await this.playtestingInstructionTextArea.fill("Test the game");
        await this.surveyNoRadioButton.click();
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
        // Click the combobox to open the dropdown
        await this.gameplayDurationDropdown.click();
        
        // Wait for the dropdown to appear
        await this.dropdownListbox.waitFor({ state: 'visible' });
        
        // Get all available option divs (divs with cursor-pointer class)
        const options = await this.dropdownListbox.locator('div.cursor-pointer').all();
        
        if (options.length === 0) {
            throw new Error('No duration options found in the dropdown');
        }
        
        // Select a random option
        const randomIndex = Math.floor(Math.random() * options.length);
        const selectedOption = options[randomIndex];
        
        // Get the duration text from the selected option
        const durationText = await selectedOption.locator('div.font-sans.text-sm').first().textContent();
        
        await selectedOption.click();
        
        return durationText?.trim() || '';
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