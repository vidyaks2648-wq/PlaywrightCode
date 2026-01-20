import { Page, Locator } from '@playwright/test';

export class PlayersPage {

    private page: Page;
    private noOfPlayersTextField: Locator;
    private minAgeThumbSlider: Locator;
    private maxAgeThumbSlider: Locator;
    private regionCombobox: Locator;
    private playersTab: Locator;
    private genderRatioSlider: Locator;
    private genreCombobox: Locator;
    private casualProfileButton: Locator;
    private midcoreProfileButton: Locator;
    private hardcoreProfileButton: Locator;
    private finishButton: Locator;
    private createrequestButton: Locator;
    private goToDashboardButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.noOfPlayersTextField = page.getByLabel('No. of Playtesters');
        this.minAgeThumbSlider = page.locator('input[aria-label="Age Range"][data-index="0"]');
        this.maxAgeThumbSlider = page.locator('input[aria-label="Age Range"][data-index="1"]');
        this.regionCombobox = page.getByRole('combobox', { name: 'Region' });
        this.playersTab = page.getByTestId('tab-label').filter({ hasText: 'Players' });
        this.genderRatioSlider = page.locator('input[type="range"][aria-label*="Gender" i]').first();
        this.genreCombobox = page.getByRole('combobox', { name: 'Genre Played' });
        this.casualProfileButton = page.getByTestId('selection-chip-label').filter({ hasText: 'Casual' });
        this.midcoreProfileButton = page.getByTestId('selection-chip-label').filter({ hasText: 'Midcore' });
        this.hardcoreProfileButton = page.getByTestId('selection-chip-label').filter({ hasText: 'Hardcore' });
        this.finishButton = page.getByRole('button', { name: 'Finish' });
        this.createrequestButton = page.getByRole('button', { name: 'Create Request' });
        this.goToDashboardButton = page.getByRole('button', { name: 'Go To Dashboard' });
    }

    async fillPlayersDetails(noOfPlayers: number, minAge: number, maxAge: number, region: string, genres: string[]) {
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

        await this.finishButton.click();

        await this.createrequestButton.click();

        await this.goToDashboardButton.click();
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
        await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
        await this.page.waitForTimeout(1000);
        
        await this.scrollToBottom();
        
        // Wait a bit for page to settle after scrolling
        await this.page.waitForTimeout(500);
        
        // Try multiple strategies to find the genre combobox
        let combobox: Locator | null = null;
        
        // Strategy 1: Try the original locator
        try {
            await this.genreCombobox.waitFor({ state: 'attached', timeout: 10000 });
            await this.genreCombobox.waitFor({ state: 'visible', timeout: 10000 });
            combobox = this.genreCombobox;
        } catch (e) {
            // Strategy 2: Try alternative locator with case-insensitive match
            try {
                const altCombobox = this.page.getByRole('combobox', { name: /genre/i });
                await altCombobox.waitFor({ state: 'attached', timeout: 10000 });
                await altCombobox.waitFor({ state: 'visible', timeout: 10000 });
                combobox = altCombobox;
            } catch (e2) {
                // Strategy 3: Try finding by aria-label directly
                try {
                    const altCombobox2 = this.page.locator('[role="combobox"][aria-label*="Genre" i]').first();
                    await altCombobox2.waitFor({ state: 'attached', timeout: 10000 });
                    await altCombobox2.waitFor({ state: 'visible', timeout: 10000 });
                    combobox = altCombobox2;
                } catch (e3) {
                    // Strategy 4: Try finding any combobox and check if it contains "genre" text
                    try {
                        const allComboboxes = await this.page.locator('[role="combobox"]').all();
                        for (const cb of allComboboxes) {
                            const ariaLabel = await cb.getAttribute('aria-label');
                            if (ariaLabel && ariaLabel.toLowerCase().includes('genre')) {
                                await cb.waitFor({ state: 'visible', timeout: 5000 });
                                combobox = cb;
                                break;
                            }
                        }
                    } catch (e4) {
                        // If all strategies fail, throw error with helpful message
                        throw new Error('Genre combobox not found. Make sure you are on the Players page and the combobox is visible. The page may still be loading.');
                    }
                }
            }
        }
        
        if (!combobox) {
            throw new Error('Genre combobox not found');
        }
        
        // Scroll combobox into view
        try {
            await combobox.scrollIntoViewIfNeeded({ timeout: 2000 });
        } catch (e) {
            // Continue if scrolling fails
        }
        
        // Click to open the dropdown
        await combobox.click();
        await this.page.waitForTimeout(300);

        // Select each genre (dropdown should stay open for multi-select)
        for (let i = 0; i < genres.length; i++) {
            const genre = genres[i];
            
            // Select the genre option using text locator
            const optionByText = this.page.locator(`text="${genre}"`).first();
            await optionByText.waitFor({ state: 'visible', timeout: 5000 });
            await optionByText.click();
            await this.page.waitForTimeout(200);
            
            // If not the last genre, check if dropdown is still open
            if (i < genres.length - 1) {
                // Check if dropdown is still open, if not reopen it
                const isExpanded = await combobox.getAttribute('aria-expanded');
                if (isExpanded !== 'true') {
                    await combobox.click();
                    await this.page.waitForTimeout(300);
                }
            }
        }
        
        // Close the dropdown by clicking on the Players tab
        await this.playersTab.click();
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
}