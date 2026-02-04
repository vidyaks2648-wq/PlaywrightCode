import { Page, Locator } from '@playwright/test';

export class PlayersPage {

    readonly page: Page;
    readonly noOfPlayersTextField: Locator;
    readonly minAgeThumbSlider: Locator;
    readonly maxAgeThumbSlider: Locator;
    readonly regionCombobox: Locator;
    readonly playersTab: Locator;
    readonly genderRatioSlider: Locator;
    readonly genreCombobox: Locator;
    readonly casualProfileButton: Locator;
    readonly midcoreProfileButton: Locator;
    readonly hardcoreProfileButton: Locator;
    readonly finishButton: Locator;
    readonly createrequestButton: Locator;
    readonly goToDashboardButton: Locator;
    readonly creditsTotal: Locator;
    readonly creditTotalPopup: Locator;
    readonly nextButton: Locator;
    readonly byopsectionButton: Locator;
    readonly headphoneOptionalToggle: Locator;
    readonly discardButton: Locator;
    readonly discardConfirmationButton: Locator;
    readonly saveDraftButtonForm: Locator;
    readonly saveDraftButtonPopup: Locator;
    constructor(page: Page) {
        this.page = page;
        this.noOfPlayersTextField = page.getByLabel('No. of Playtesters');
        this.minAgeThumbSlider = page.locator('input[aria-label="Age Range"][data-index="0"]');
        this.maxAgeThumbSlider = page.locator('input[aria-label="Age Range"][data-index="1"]');
        this.regionCombobox = page.getByRole('combobox', { name: 'Region' });
        this.playersTab = page.getByTestId('tab-label').filter({ hasText: 'Players' });
        this.genderRatioSlider = page.locator('input[type="range"][aria-label*="Gender" i]').first();
        this.genreCombobox = page.locator('//span[text()="Select game genres"]');
        this.casualProfileButton = page.getByTestId('selection-chip-label').filter({ hasText: 'Casual' });
        this.midcoreProfileButton = page.getByTestId('selection-chip-label').filter({ hasText: 'Midcore' });
        this.hardcoreProfileButton = page.getByTestId('selection-chip-label').filter({ hasText: 'Hardcore' });
        this.finishButton = page.getByRole('button', { name: 'Finish' });
        this.nextButton = page.getByRole('button', { name: 'Next' });
        this.createrequestButton = page.getByRole('button', { name: 'Create Request' });
        this.goToDashboardButton = page.getByRole('button', { name: 'Go To Dashboard' });
        this.creditsTotal = page.locator("//p[text()='Total Credits']/following::div/p");
        this.creditTotalPopup = page.locator("(//p[text()='Total Credits'])[2]/following::div/p");
        this.byopsectionButton = page.locator("//div[text()='Bring Your Own Players']");
        this.headphoneOptionalToggle = page.locator("button[role='switch']").nth(0);
        this.discardButton = page.locator('//i[text()="close"]');
        this.discardConfirmationButton = page.locator("//button[text()='Discard and Leave']");
        this.saveDraftButtonForm = page.locator('//button[text()="Save Draft"]').nth(0);
        this.saveDraftButtonPopup = page.locator('//button[text()="Save Draft"]').nth(1);
    }

    async fillPlayersDetails(noOfPlayers: number, minAge: number, maxAge: number, region: string, genres: string[], isByop?: boolean, isHeadphonesOptional?: boolean) {
        if (!isByop) {
            // Validate that minAge is less than maxAge
            if (minAge >= maxAge) {
                throw new Error(`minAge (${minAge}) must be less than maxAge (${maxAge})`);
            }

            // Fill number of players
            await this.noOfPlayersTextField.waitFor({ state: 'visible' });
            await this.noOfPlayersTextField.fill(noOfPlayers.toString());


            // Set min age first (for range sliders, min should be set before max)
            await this.moveAgeSlider(this.minAgeThumbSlider, minAge);

            // Then set max age
            await this.moveAgeSlider(this.maxAgeThumbSlider, maxAge);

            // Select region
            await this.selectRegion(region);
            await this.page.waitForTimeout(300);

            // Set the gender ratio slider value
            await this.setGenderRatio(45);

            // Select the genres
            await this.selectGenres(genres);

            await this.selectAllGameProfiles();
        }
        else {
            await this.byopsectionButton.click();
            await this.noOfPlayersTextField.waitFor({ state: 'visible' });
            await this.noOfPlayersTextField.fill(noOfPlayers.toString());

            //disable the headphoneoptional toggle
            if (isHeadphonesOptional) {
                await this.headphoneOptionalToggle.click({ force: true });
            }

        }

        // await this.finishButton.click();

        // await this.createrequestButton.click();

        // await this.goToDashboardButton.click();
    }

    async moveAgeSlider(
        slider: Locator,
        targetValue: number,
        min = 18,
        max = 55
    ) {
        // Ensure the slider is visible and enabled
        await slider.waitFor({ state: 'visible' });
        await slider.waitFor({ state: 'attached' });

        // Scroll into view if needed
        await slider.scrollIntoViewIfNeeded();

        // Get the current min and max attributes from the slider
        const minAttr = await slider.getAttribute('min');
        const maxAttr = await slider.getAttribute('max');
        const stepAttr = await slider.getAttribute('step');
        const actualMin = minAttr ? parseFloat(minAttr) : min;
        const actualMax = maxAttr ? parseFloat(maxAttr) : max;
        const step = stepAttr ? parseFloat(stepAttr) : 1;

        // Clamp the target value to the valid range
        const clampedValue = Math.max(actualMin, Math.min(actualMax, targetValue));

        // Try method 1: Use fill() method (works for some range inputs)
        try {
            await slider.fill(clampedValue.toString());

            // Verify the value was set
            const currentValue = await slider.inputValue();
            if (Math.abs(parseFloat(currentValue) - clampedValue) < step) {
                return; // Success
            }
        } catch (e) {
            // fill() didn't work
        }

        // Final verification
        const finalValue = await slider.inputValue();
        const finalValueNum = parseFloat(finalValue);
        if (Math.abs(finalValueNum - clampedValue) > step) {
            console.warn(`Slider value ${finalValueNum} does not match target ${clampedValue}`);
        }
    }

    /**
     * Selects a country/region from the region combobox dropdown
     * @param countryName - The name of the country/region to select (e.g., "United States", "India", "United Kingdom")
     */
    async selectRegion(countryName: string): Promise<void> {
        // Wait for the combobox to be visible
        await this.regionCombobox.waitFor({ state: 'visible' });

        // Try to scroll into view, but don't fail if it times out
        try {
            await this.regionCombobox.scrollIntoViewIfNeeded({ timeout: 2000 });
        } catch (e) {
            // Continue if scrolling fails
        }

        // Click to open the dropdown
        await this.regionCombobox.click();
        // await this.page.waitForTimeout(300);

        // Select the country option using text locator (this method works)
        const optionByText = this.page.locator(`text="${countryName}"`).first();
        await optionByText.waitFor({ state: 'visible', timeout: 5000 });
        await optionByText.click();

        // Close the dropdown by clicking on the Players tab
        await this.playersTab.click();
    }

    /**
     * Sets the gender ratio slider value
     * @param genderRatio - The gender ratio percentage value (0-100)
     */
    async setGenderRatio(genderRatio: number): Promise<void> {

        const slider = this.genderRatioSlider
        await slider.waitFor({ state: 'visible', timeout: 10000 });

        // Scroll into view if needed
        try {
            await slider.scrollIntoViewIfNeeded({ timeout: 2000 });
        } catch (e) {
            // Continue if scrolling fails
        }

        // Get the current min and max attributes from the slider
        const minAttr = await slider.getAttribute('min');
        const maxAttr = await slider.getAttribute('max');
        const stepAttr = await slider.getAttribute('step');
        const actualMin = minAttr ? parseFloat(minAttr) : 0;
        const actualMax = maxAttr ? parseFloat(maxAttr) : 100;
        const step = stepAttr ? parseFloat(stepAttr) : 1;

        // Clamp the target value to the valid range (0-100)
        const clampedValue = Math.max(actualMin, Math.min(actualMax, genderRatio));

        // Set the value using fill() method
        await slider.fill(clampedValue.toString());
        await this.page.waitForTimeout(300);

        // Verify the value was set
        const currentValue = await slider.inputValue();
        const currentValueNum = parseFloat(currentValue);

        if (Math.abs(currentValueNum - clampedValue) > step) {
            console.warn(`Gender ratio slider value ${currentValueNum} does not match target ${clampedValue}`);
        }
    }

    /**
     * Selects up to 3 game genres from the Genre Played dropdown
     * @param genres - Array of genre names to select (max 3 genres)
     */
    async selectGenres(genres: string[]): Promise<void> {
        // Validate that we don't select more than 3 genres
        if (genres.length > 3) {
            throw new Error(`Cannot select more than 3 genres. Provided: ${genres.length}`);
        }

        // First, ensure we're on the Players page by waiting for the Players tab
        await this.playersTab.waitFor({ state: 'visible', timeout: 10000 });

        // Wait for page to be ready
        await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => { });
        await this.page.waitForTimeout(1000);

        await this.scrollToBottom();

        // Wait a bit for page to settle after scrolling
        await this.page.waitForTimeout(500);

        // Try multiple strategies to find the genre combobox
        this.genreCombobox.waitFor({ state: 'visible', timeout: 10000 });
        this.genreCombobox.click();



        // Select each genre (dropdown should stay open for multi-select)
        for (let i = 0; i < genres.length; i++) {
            const genre = genres[i];

            // Select the genre option using text locator
            const optionByText = this.page.locator(`text="${genre}"`).first();
            await optionByText.waitFor({ state: 'visible', timeout: 5000 });
            await optionByText.click();
            await this.page.waitForTimeout(200);
        }

        // Close the dropdown by clicking on the Players tab
        //await this.playersTab.click();
    }

    /**
     * Scrolls to the bottom of the page without affecting form controls
     */
    async scrollToBottom(): Promise<void> {
        // Use page.evaluate to directly scroll to bottom
        await this.page.evaluate(() => {
            const scrollHeight = Math.max(
                document.body.scrollHeight,
                document.documentElement.scrollHeight,
                document.body.offsetHeight,
                document.documentElement.offsetHeight,
                document.body.clientHeight,
                document.documentElement.clientHeight
            );
            window.scrollTo(0, scrollHeight);
        });

        // Also try scrolling to Players tab to ensure we're at the bottom
        try {
            await this.playersTab.scrollIntoViewIfNeeded({ timeout: 2000 });
            // await this.page.waitForTimeout(200);
        } catch (e) {
            // If Players tab scroll fails, that's okay - we already scrolled
        }
    }

    /**
     * Selects all three game profile buttons (Casual, Midcore, Hardcore)
     */
    async selectAllGameProfiles(): Promise<void> {

        // Get parent buttons (the actual clickable button elements)
        const casualButton = this.casualProfileButton.locator('..');
        const midcoreButton = this.midcoreProfileButton.locator('..');
        const hardcoreButton = this.hardcoreProfileButton.locator('..');

        // Select Casual profile button - try multiple approaches
        await this.casualProfileButton.waitFor({ state: 'visible', timeout: 10000 });
        try {
            await casualButton.scrollIntoViewIfNeeded({ timeout: 2000 });
        } catch (e) {
            // Continue if scrolling fails
        }
        // Click the button element directly
        await casualButton.click({ force: true });
        await this.page.waitForTimeout(500);

        // Verify Casual is selected, if not try clicking again
        const casualSelected = await casualButton.getAttribute('data-selected');
        if (casualSelected !== 'true') {
            await casualButton.click({ force: true });
        }

        // Select Midcore profile button
        await this.midcoreProfileButton.waitFor({ state: 'visible', timeout: 10000 });
        try {
            await midcoreButton.scrollIntoViewIfNeeded({ timeout: 2000 });
        } catch (e) {
            // Continue if scrolling fails
        }
        await midcoreButton.click({ force: true });

        // Select Hardcore profile button
        await this.hardcoreProfileButton.waitFor({ state: 'visible', timeout: 10000 });
        try {
            await hardcoreButton.scrollIntoViewIfNeeded({ timeout: 2000 });
        } catch (e) {
            // Continue if scrolling fails
        }
        await hardcoreButton.click({ force: true });
    }

    async clickFinishButton(): Promise<void> {
        await this.finishButton.waitFor({ state: 'visible', timeout: 10000 });
        await this.finishButton.click({ force: true });
    }

    async clickCreateRequestButton(): Promise<void> {
        await this.createrequestButton.waitFor({ state: 'visible', timeout: 10000 });
        await this.createrequestButton.click({ force: true });
    }

    async clickGoToDashboardButton(): Promise<void> {
        await this.goToDashboardButton.waitFor({ state: 'visible', timeout: 10000 });
        await this.goToDashboardButton.click({ force: true });
    }

    async clickNextButton(): Promise<void> {
        await this.nextButton.waitFor({ state: 'visible', timeout: 10000 });
        await this.nextButton.click({ force: true });
    }

    async clickDiscardButton(): Promise<void> {
        await this.discardButton.waitFor({ state: 'visible', timeout: 10000 });
        await this.discardButton.click({ force: true });
    }

    async clickDiscardConfirmationButton(): Promise<void> {
        await this.discardConfirmationButton.waitFor({ state: 'visible', timeout: 10000 });
        await this.discardConfirmationButton.click({ force: true });
    }

    async clickSaveDraftButtonForm(): Promise<void> {
        await this.saveDraftButtonForm.waitFor({ state: 'visible', timeout: 10000 });
        await this.saveDraftButtonForm.click({ force: true });
    }

    async clickSaveDraftButtonPopup(): Promise<void> {
        await this.saveDraftButtonPopup.waitFor({ state: 'visible', timeout: 10000 });
        await this.saveDraftButtonPopup.click({ force: true });
    }
}