import { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { DashboardPage } from './DashboardPage';
import { CreatePlaytestPage } from './CreatePlaytestPage';
import { ProjectDetailsPage } from './ProjectDetailsPage';
import { PlaytestSetupPage } from './PlaytestSetupPage';
import { PlayersPage } from './PlayersPage';



export class PageObjectManager {
    private page: Page;
    private loginPage: LoginPage;
    private dashboardPage: DashboardPage;
    private createPlaytestPage: CreatePlaytestPage;
    private ProjectDetailsPage: ProjectDetailsPage;
    private playtestSetupPage: PlaytestSetupPage;
    private playersPage: PlayersPage;
    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.createPlaytestPage = new CreatePlaytestPage(this.page);
        this.ProjectDetailsPage = new ProjectDetailsPage(this.page);
        this.playtestSetupPage = new PlaytestSetupPage(this.page);
        this.playersPage = new PlayersPage(this.page);
    }

    getLoginPage() {
        return this.loginPage;
    }
    getDashboardPage() {
        return this.dashboardPage
    }

    getCreatePlaytestPage() {
        return this.createPlaytestPage;
    }
    
    getProjectDetailsPage() {
        return this.ProjectDetailsPage;
    }

    getPlaytestSetupPage() {
        return this.playtestSetupPage;
    }

    getPlayersPage() {
        return this.playersPage;
    }

}