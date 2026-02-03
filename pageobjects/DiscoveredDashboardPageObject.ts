import { Page, Locator } from '@playwright/test';

/**
 * Dashboard Page Object Model
 * Auto-generated from discovered locators on the dashboard page
 */
export class DiscoveredDashboardPageObject {
    private page: Page;

    // Button locators
    private workspacesButton: Locator;
    private sportsesportsButton: Locator;
    private notificationsButton: Locator;
    private helpButton: Locator;
    private kButton: Locator;
    private addNewPlaytestButton: Locator;
    private arrowforwardButton: Locator;

    // Other element locators
    private gamestudiosidenavheaderDiv: Locator;
    private gamestudiosidenavcustomcontentDiv: Locator;

    constructor(page: Page) {
        this.page = page;

        this.workspacesButton = page.getByRole('button', { name: 'workspaces' });
        this.sportsesportsButton = page.getByRole('button', { name: 'sports_esports' });
        this.notificationsButton = page.getByRole('button', { name: 'notifications' });
        this.helpButton = page.getByRole('button', { name: 'help' });
        this.kButton = page.getByRole('button', { name: 'K' });
        this.addNewPlaytestButton = page.getByRole('button', { name: 'addNew Playtest' });
        this.arrowforwardButton = page.getByRole('button', { name: 'arrow_forward' });
        this.gamestudiosidenavheaderDiv = page.getByTestId('game-studio-sidenav-header');
        this.gamestudiosidenavcustomcontentDiv = page.getByTestId('game-studio-sidenav-custom-content');
    }

    // ========== Button Methods ==========

    /**
     * Click the workspaces button
     */
    async clickWorkspaces() {
        await this.workspacesButton.click();
    }

    /**
     * Click the sports_esports button
     */
    async clickSportsesports() {
        await this.sportsesportsButton.click();
    }

    /**
     * Click the notifications button
     */
    async clickNotifications() {
        await this.notificationsButton.click();
    }

    /**
     * Click the help button
     */
    async clickHelp() {
        await this.helpButton.click();
    }

    /**
     * Click the K button
     */
    async clickK() {
        await this.kButton.click();
    }

    /**
     * Click the addNew Playtest button
     */
    async clickAddNewPlaytest() {
        await this.addNewPlaytestButton.click();
    }

    /**
     * Click the arrow_forward button
     */
    async clickArrowforward() {
        await this.arrowforwardButton.click();
    }

    // ========== Other Element Methods ==========

    /**
     * Get text content from gamestudiosidenavheaderDiv
     */
    async getGamestudiosidenavheaderDivText(): Promise<string | null> {
        return await this.gamestudiosidenavheaderDiv.textContent();
    }

    /**
     * Get text content from gamestudiosidenavcustomcontentDiv
     */
    async getGamestudiosidenavcustomcontentDivText(): Promise<string | null> {
        return await this.gamestudiosidenavcustomcontentDiv.textContent();
    }

}
