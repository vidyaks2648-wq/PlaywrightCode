import { Page, Locator } from '@playwright/test';

export class NewDashBoardPage {
    private page: Page;

    // Main action buttons
    private newPlaytestButton: Locator;
    private addNewPlaytestButton: Locator;
    
    // FTUE (First Time User Experience) popup elements
    private ftuePopupCloseButton: Locator;
    private ftueBannerCloseButton: Locator;
    
    // "Tell us what you do" modal elements
    private tellUsWhatYouDoCloseButton: Locator;
    private gameDesignerButton: Locator;
    private gameDeveloperButton: Locator;
    private gamePublisherButton: Locator;
    private tellUsWhatYouDoSaveButton: Locator;
    private tellUsWhatYouDoContinueButton: Locator;
    
    // Navigation elements
    private dashboardLink: Locator;
    private playtestsLink: Locator;
    private playersLink: Locator;
    private settingsLink: Locator;
    
    // Common UI elements
    private searchInput: Locator;
    private filterButton: Locator;
    private sortButton: Locator;
    
    // Playtest list/cards (if applicable)
    private playtestCards: Locator;
    private playtestCardTitle: Locator;
    
    // User profile elements
    private userProfileButton: Locator;
    private userMenuDropdown: Locator;
    private logoutButton: Locator;
    
    // Notification elements
    private notificationBell: Locator;
    private notificationBadge: Locator;
    
    // Page headings
    private pageHeading: Locator;
    private pageSubheading: Locator;

    constructor(page: Page) {
        this.page = page;
        
        // Main action buttons - using multiple strategies for reliability
        this.newPlaytestButton = page.getByRole('button', { name: /new playtest/i });
        this.addNewPlaytestButton = page.getByRole('button', { name: /add new playtest/i });
        
        // FTUE popup elements
        this.ftuePopupCloseButton = page.getByText("close").nth(1);
        this.ftueBannerCloseButton = page.getByText('Close').nth(1);
        
        // "Tell us what you do" modal elements
        this.tellUsWhatYouDoCloseButton = page.getByTestId("modal-close");
        this.gameDesignerButton = page.getByRole('button', { name: 'Game Designer' });
        this.gameDeveloperButton = page.getByRole('button', { name: 'Game Developer' });
        this.gamePublisherButton = page.getByRole('button', { name: 'Game Publisher' });
        this.tellUsWhatYouDoSaveButton = page.getByRole('button', { name: 'Save' });
        this.tellUsWhatYouDoContinueButton = page.getByRole('button', { name: 'Continue' });
        
        // Navigation elements - using role-based locators
        this.dashboardLink = page.getByRole('link', { name: /dashboard/i });
        this.playtestsLink = page.getByRole('link', { name: /playtests/i });
        this.playersLink = page.getByRole('link', { name: /players/i });
        this.settingsLink = page.getByRole('link', { name: /settings/i });
        
        // Common UI elements
        this.searchInput = page.locator('input[type="search"], input[placeholder*="Search"], input[placeholder*="search"]');
        this.filterButton = page.getByRole('button', { name: /filter/i });
        this.sortButton = page.getByRole('button', { name: /sort/i });
        
        // Playtest list/cards
        this.playtestCards = page.locator('[data-testid*="playtest"], [class*="playtest-card"], [class*="PlaytestCard"]');
        this.playtestCardTitle = page.locator('[data-testid*="playtest-title"], [class*="playtest-title"]');
        
        // User profile elements
        this.userProfileButton = page.locator('[data-testid*="user"], [aria-label*="user"], [aria-label*="profile"]');
        this.userMenuDropdown = page.locator('[data-testid*="user-menu"], [class*="user-menu"]');
        this.logoutButton = page.getByRole('button', { name: /logout/i });
        
        // Notification elements
        this.notificationBell = page.locator('[data-testid*="notification"], [aria-label*="notification"], button[aria-label*="notifications"]');
        this.notificationBadge = page.locator('[data-testid*="notification-badge"], [class*="notification-badge"]');
        
        // Page headings
        this.pageHeading = page.getByRole('heading', { level: 1 });
        this.pageSubheading = page.getByRole('heading', { level: 2 });
    }

    // Navigation methods
    async navigateToDashboard() {
        await this.page.goto('https://ptweb.lysto.io/dashboard', { waitUntil: 'networkidle' });
    }

    async clickPlaytestsLink() {
        await this.playtestsLink.click();
    }

    async clickPlayersLink() {
        await this.playersLink.click();
    }

    async clickSettingsLink() {
        await this.settingsLink.click();
    }

    // Main action methods
    async clickNewPlaytestButton() {
        // Wait for and close FTUE popup if visible
        await this.closeFtuePopupIfVisible();
        
        // Wait for and close "Tell us what you do" popup if visible
        await this.closeTellUsWhatYouDoPopupIfVisible();
        
        // Click the new playtest button
        await this.newPlaytestButton.or(this.addNewPlaytestButton).click();
    }

    async clickAddNewPlaytestButton() {
        await this.closeFtuePopupIfVisible();
        await this.closeTellUsWhatYouDoPopupIfVisible();
        await this.addNewPlaytestButton.click();
    }

    // FTUE popup handling
    async closeFtuePopupIfVisible() {
        try {
            await this.ftuePopupCloseButton.waitFor({ state: 'visible', timeout: 3000 });
            await this.ftuePopupCloseButton.click();
        } catch (e) {
            console.log("FTUE popup not visible");
        }
    }

    async closeFtueBannerIfVisible() {
        try {
            await this.ftueBannerCloseButton.waitFor({ state: 'visible', timeout: 3000 });
            await this.ftueBannerCloseButton.click();
        } catch (e) {
            console.log("FTUE banner not visible");
        }
    }

    // "Tell us what you do" modal handling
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

    async selectGameDesigner() {
        await this.gameDesignerButton.click();
    }

    async selectGameDeveloper() {
        await this.gameDeveloperButton.click();
    }

    async selectGamePublisher() {
        await this.gamePublisherButton.click();
    }

    async saveTellUsWhatYouDoSelection() {
        await this.tellUsWhatYouDoSaveButton.click();
    }

    async continueTellUsWhatYouDo() {
        await this.tellUsWhatYouDoContinueButton.click();
    }

    async closeTellUsWhatYouDoModal() {
        await this.tellUsWhatYouDoCloseButton.click();
    }

    // Search functionality
    async search(query: string) {
        await this.searchInput.fill(query);
        await this.page.keyboard.press('Enter');
    }

    async clearSearch() {
        await this.searchInput.clear();
    }

    // Filter and sort
    async clickFilterButton() {
        await this.filterButton.click();
    }

    async clickSortButton() {
        await this.sortButton.click();
    }

    // Playtest list interactions
    async getPlaytestCards() {
        return await this.playtestCards.all();
    }

    async getPlaytestCardCount(): Promise<number> {
        return await this.playtestCards.count();
    }

    async clickPlaytestCard(index: number) {
        const cards = await this.playtestCards.all();
        if (cards[index]) {
            await cards[index].click();
        }
    }

    async getPlaytestCardTitle(index: number): Promise<string | null> {
        const cards = await this.playtestCards.all();
        if (cards[index]) {
            return await cards[index].locator(this.playtestCardTitle).textContent();
        }
        return null;
    }

    // User profile methods
    async clickUserProfile() {
        await this.userProfileButton.click();
    }

    async clickLogout() {
        await this.userProfileButton.click();
        await this.logoutButton.click();
    }

    // Notification methods
    async clickNotificationBell() {
        await this.notificationBell.click();
    }

    async getNotificationCount(): Promise<number> {
        try {
            const badgeText = await this.notificationBadge.textContent();
            return parseInt(badgeText || '0', 10);
        } catch (e) {
            return 0;
        }
    }

    // Page information methods
    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    async getPageHeading(): Promise<string | null> {
        return await this.pageHeading.textContent();
    }

    async getPageSubheading(): Promise<string | null> {
        return await this.pageSubheading.textContent();
    }

    // Wait methods
    async waitForDashboardToLoad() {
        await this.page.waitForURL('**/dashboard**', { timeout: 10000 });
        await this.page.waitForLoadState('networkidle');
    }

    async waitForNewPlaytestButton() {
        await this.newPlaytestButton.or(this.addNewPlaytestButton).waitFor({ state: 'visible', timeout: 10000 });
    }

    // Utility methods
    async takeScreenshot(filename: string) {
        await this.page.screenshot({ path: filename, fullPage: true });
    }

    async isNewPlaytestButtonVisible(): Promise<boolean> {
        try {
            return await this.newPlaytestButton.or(this.addNewPlaytestButton).isVisible();
        } catch (e) {
            return false;
        }
    }
}
