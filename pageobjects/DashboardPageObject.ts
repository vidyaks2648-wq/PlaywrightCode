import { Page, Locator } from '@playwright/test';

/**
 * Dashboard Page Object Model
 * Contains all locators and methods for interacting with the Dashboard page
 */
export class DashboardPageObject {
    private page: Page;

    // ========== FTUE (First Time User Experience) Popup Locators ==========
    private ftuePopupCloseButton: Locator;
    private ftueBannerCloseButton: Locator;

    // ========== Main Action Button Locators ==========
    private newPlaytestButton: Locator;
    private addNewPlaytestButton: Locator;

    // ========== "Tell us what you do" Modal Locators ==========
    private tellUsWhatYouDoCloseButton: Locator;
    private gameDesignerButton: Locator;
    private gameDeveloperButton: Locator;
    private gamePublisherButton: Locator;
    private tellUsWhatYouDoSaveButton: Locator;
    private tellUsWhatYouDoContinueButton: Locator;

    // ========== Navigation Locators ==========
    private dashboardLink: Locator;
    private playtestsLink: Locator;
    private playersLink: Locator;
    private settingsLink: Locator;

    // ========== Search and Filter Locators ==========
    private searchInput: Locator;
    private filterButton: Locator;
    private sortButton: Locator;

    // ========== Playtest List/Card Locators ==========
    private playtestCards: Locator;
    private playtestCardTitle: Locator;
    private playtestCardStatus: Locator;

    // ========== User Profile Locators ==========
    private userProfileButton: Locator;
    private userMenuDropdown: Locator;
    private logoutButton: Locator;

    // ========== Notification Locators ==========
    private notificationBell: Locator;
    private notificationBadge: Locator;

    // ========== Page Content Locators ==========
    private pageHeading: Locator;
    private pageSubheading: Locator;
    private emptyStateMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        // FTUE popup locators
        this.ftuePopupCloseButton = page.getByText("close").nth(1);
        this.ftueBannerCloseButton = page.getByText('Close').nth(1);

        // Main action buttons - using the actual locator from DashboardPage.ts
        this.newPlaytestButton = page.getByRole('button', { name: 'add New Playtest' });
        this.addNewPlaytestButton = page.getByRole('button', { name: /add new playtest/i });

        // "Tell us what you do" modal locators
        this.tellUsWhatYouDoCloseButton = page.getByTestId("modal-close");
        this.gameDesignerButton = page.getByRole('button', { name: 'Game Designer' });
        this.gameDeveloperButton = page.getByRole('button', { name: 'Game Developer' });
        this.gamePublisherButton = page.getByRole('button', { name: 'Game Publisher' });
        this.tellUsWhatYouDoSaveButton = page.getByRole('button', { name: 'Save' });
        this.tellUsWhatYouDoContinueButton = page.getByRole('button', { name: 'Continue' });

        // Navigation locators
        this.dashboardLink = page.getByRole('link', { name: /dashboard/i });
        this.playtestsLink = page.getByRole('link', { name: /playtests/i });
        this.playersLink = page.getByRole('link', { name: /players/i });
        this.settingsLink = page.getByRole('link', { name: /settings/i });

        // Search and filter locators
        this.searchInput = page.locator('input[type="search"], input[placeholder*="Search"], input[placeholder*="search"]');
        this.filterButton = page.getByRole('button', { name: /filter/i });
        this.sortButton = page.getByRole('button', { name: /sort/i });

        // Playtest list/cards locators
        this.playtestCards = page.locator('[data-testid*="playtest"], [class*="playtest-card"], [class*="PlaytestCard"]');
        this.playtestCardTitle = page.locator('[data-testid*="playtest-title"], [class*="playtest-title"]');
        this.playtestCardStatus = page.locator('[data-testid*="playtest-status"], [class*="playtest-status"]');

        // User profile locators
        this.userProfileButton = page.locator('[data-testid*="user"], [aria-label*="user"], [aria-label*="profile"]');
        this.userMenuDropdown = page.locator('[data-testid*="user-menu"], [class*="user-menu"]');
        this.logoutButton = page.getByRole('button', { name: /logout/i });

        // Notification locators
        this.notificationBell = page.locator('[data-testid*="notification"], [aria-label*="notification"], button[aria-label*="notifications"]');
        this.notificationBadge = page.locator('[data-testid*="notification-badge"], [class*="notification-badge"]');

        // Page content locators
        this.pageHeading = page.getByRole('heading', { level: 1 });
        this.pageSubheading = page.getByRole('heading', { level: 2 });
        this.emptyStateMessage = page.locator('[data-testid*="empty"], [class*="empty-state"]');
    }

    // ========== Navigation Methods ==========
    
    /**
     * Navigate to the dashboard page
     */
    async navigateToDashboard() {
        await this.page.goto('https://ptweb.lysto.io/dashboard', { waitUntil: 'networkidle' });
    }

    /**
     * Click on the Playtests link in navigation
     */
    async clickPlaytestsLink() {
        await this.playtestsLink.click();
    }

    /**
     * Click on the Players link in navigation
     */
    async clickPlayersLink() {
        await this.playersLink.click();
    }

    /**
     * Click on the Settings link in navigation
     */
    async clickSettingsLink() {
        await this.settingsLink.click();
    }

    // ========== Main Action Methods ==========

    /**
     * Click the New Playtest button, handling any popups that may appear
     */
    async clickNewPlaytestButton() {
        await this.closeFtuePopupIfVisible();
        await this.closeTellUsWhatYouDoPopupIfVisible();
        await this.newPlaytestButton.click();
    }

    /**
     * Click the Add New Playtest button
     */
    async clickAddNewPlaytestButton() {
        await this.closeFtuePopupIfVisible();
        await this.closeTellUsWhatYouDoPopupIfVisible();
        await this.addNewPlaytestButton.click();
    }

    // ========== FTUE Popup Handling Methods ==========

    /**
     * Close FTUE popup if it's visible
     */
    async closeFtuePopupIfVisible() {
        try {
            await this.ftuePopupCloseButton.waitFor({ state: 'visible', timeout: 3000 });
            await this.ftuePopupCloseButton.click();
        } catch (e) {
            console.log("FTUE popup not visible");
        }
    }

    /**
     * Close FTUE banner if it's visible
     */
    async closeFtueBannerIfVisible() {
        try {
            await this.ftueBannerCloseButton.waitFor({ state: 'visible', timeout: 3000 });
            await this.ftueBannerCloseButton.click();
        } catch (e) {
            console.log("FTUE banner not visible");
        }
    }

    // ========== "Tell us what you do" Modal Methods ==========

    /**
     * Close "Tell us what you do" popup if visible
     */
    async closeTellUsWhatYouDoPopupIfVisible() {
        try {
            await this.gameDesignerButton.waitFor({ state: 'visible', timeout: 3000 });
            await this.gameDesignerButton.click();
            await this.tellUsWhatYouDoSaveButton.click();
            await this.tellUsWhatYouDoContinueButton.click();
            await this.ftueBannerCloseButton.click();
        } catch (e) {
            console.log("'Tell us what you do' popup is not visible");
        }
    }

    /**
     * Select Game Designer role
     */
    async selectGameDesigner() {
        await this.gameDesignerButton.click();
    }

    /**
     * Select Game Developer role
     */
    async selectGameDeveloper() {
        await this.gameDeveloperButton.click();
    }

    /**
     * Select Game Publisher role
     */
    async selectGamePublisher() {
        await this.gamePublisherButton.click();
    }

    /**
     * Save the selection in "Tell us what you do" modal
     */
    async saveTellUsWhatYouDoSelection() {
        await this.tellUsWhatYouDoSaveButton.click();
    }

    /**
     * Continue after saving selection in "Tell us what you do" modal
     */
    async continueTellUsWhatYouDo() {
        await this.tellUsWhatYouDoContinueButton.click();
    }

    /**
     * Close the "Tell us what you do" modal
     */
    async closeTellUsWhatYouDoModal() {
        await this.tellUsWhatYouDoCloseButton.click();
    }

    // ========== Search Methods ==========

    /**
     * Enter search query and submit
     * @param query - The search query to enter
     */
    async search(query: string) {
        await this.searchInput.fill(query);
        await this.page.keyboard.press('Enter');
    }

    /**
     * Clear the search input
     */
    async clearSearch() {
        await this.searchInput.clear();
    }

    /**
     * Get the current search input value
     */
    async getSearchValue(): Promise<string> {
        return await this.searchInput.inputValue();
    }

    // ========== Filter and Sort Methods ==========

    /**
     * Click the filter button
     */
    async clickFilterButton() {
        await this.filterButton.click();
    }

    /**
     * Click the sort button
     */
    async clickSortButton() {
        await this.sortButton.click();
    }

    // ========== Playtest List Methods ==========

    /**
     * Get all playtest cards
     */
    async getPlaytestCards() {
        return await this.playtestCards.all();
    }

    /**
     * Get the count of playtest cards
     */
    async getPlaytestCardCount(): Promise<number> {
        return await this.playtestCards.count();
    }

    /**
     * Click on a playtest card by index
     * @param index - Zero-based index of the card to click
     */
    async clickPlaytestCard(index: number) {
        const cards = await this.playtestCards.all();
        if (cards[index]) {
            await cards[index].click();
        }
    }

    /**
     * Get the title of a playtest card by index
     * @param index - Zero-based index of the card
     */
    async getPlaytestCardTitle(index: number): Promise<string | null> {
        const cards = await this.playtestCards.all();
        if (cards[index]) {
            return await cards[index].locator(this.playtestCardTitle).textContent();
        }
        return null;
    }

    /**
     * Get the status of a playtest card by index
     * @param index - Zero-based index of the card
     */
    async getPlaytestCardStatus(index: number): Promise<string | null> {
        const cards = await this.playtestCards.all();
        if (cards[index]) {
            return await cards[index].locator(this.playtestCardStatus).textContent();
        }
        return null;
    }

    // ========== User Profile Methods ==========

    /**
     * Click on the user profile button
     */
    async clickUserProfile() {
        await this.userProfileButton.click();
    }

    /**
     * Logout from the application
     */
    async clickLogout() {
        await this.userProfileButton.click();
        await this.logoutButton.click();
    }

    // ========== Notification Methods ==========

    /**
     * Click on the notification bell
     */
    async clickNotificationBell() {
        await this.notificationBell.click();
    }

    /**
     * Get the notification count from the badge
     */
    async getNotificationCount(): Promise<number> {
        try {
            const badgeText = await this.notificationBadge.textContent();
            return parseInt(badgeText || '0', 10);
        } catch (e) {
            return 0;
        }
    }

    // ========== Page Information Methods ==========

    /**
     * Get the page title
     */
    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    /**
     * Get the main page heading text
     */
    async getPageHeading(): Promise<string | null> {
        return await this.pageHeading.textContent();
    }

    /**
     * Get the page subheading text
     */
    async getPageSubheading(): Promise<string | null> {
        return await this.pageSubheading.textContent();
    }

    /**
     * Get the empty state message if present
     */
    async getEmptyStateMessage(): Promise<string | null> {
        try {
            return await this.emptyStateMessage.textContent();
        } catch (e) {
            return null;
        }
    }

    // ========== Wait Methods ==========

    /**
     * Wait for the dashboard to load completely
     */
    async waitForDashboardToLoad() {
        await this.page.waitForURL('**/dashboard**', { timeout: 10000 });
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Wait for the New Playtest button to be visible
     */
    async waitForNewPlaytestButton() {
        await this.newPlaytestButton.waitFor({ state: 'visible', timeout: 10000 });
    }

    /**
     * Wait for playtest cards to be visible
     */
    async waitForPlaytestCards() {
        await this.playtestCards.first().waitFor({ state: 'visible', timeout: 10000 });
    }

    // ========== Utility Methods ==========

    /**
     * Take a screenshot of the dashboard
     * @param filename - Path where to save the screenshot
     */
    async takeScreenshot(filename: string) {
        await this.page.screenshot({ path: filename, fullPage: true });
    }

    /**
     * Check if New Playtest button is visible
     */
    async isNewPlaytestButtonVisible(): Promise<boolean> {
        try {
            return await this.newPlaytestButton.isVisible();
        } catch (e) {
            return false;
        }
    }

    /**
     * Check if the page is loaded (by checking for key elements)
     */
    async isPageLoaded(): Promise<boolean> {
        try {
            await this.pageHeading.waitFor({ state: 'visible', timeout: 5000 });
            return true;
        } catch (e) {
            return false;
        }
    }
}
