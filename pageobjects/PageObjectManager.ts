import { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { DashboardPage } from './DashboardPage';
import { CreatePlaytestPage } from './CreatePlaytestPage';
import { ProjectDetailsPage } from './ProjectDetailsPage';
import { PlaytestSetupPage } from './PlaytestSetupPage';
import { PlayersPage } from './PlayersPage';
import {Navbar} from './Navbar';
import {RequestListPage} from './RequestListPage';
import {SurveyPage} from './SurveyPage';



export class PageObjectManager {
    private page: Page;
    private loginPage: LoginPage;
    private dashboardPage: DashboardPage;
    private createPlaytestPage: CreatePlaytestPage;
    private ProjectDetailsPage: ProjectDetailsPage;
    private playtestSetupPage: PlaytestSetupPage;
    private playersPage: PlayersPage;
    private navbar: Navbar;
    private requestListPage: RequestListPage;
    private surveyPage: SurveyPage;
    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.createPlaytestPage = new CreatePlaytestPage(this.page);
        this.ProjectDetailsPage = new ProjectDetailsPage(this.page);
        this.playtestSetupPage = new PlaytestSetupPage(this.page);
        this.playersPage = new PlayersPage(this.page);
        this.navbar = new Navbar(this.page);
        this.requestListPage = new RequestListPage(this.page);
        this.surveyPage= new SurveyPage(this.page);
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

    getNavbar() {
        return this.navbar;
    }

    getRequestListPage() {
        return this.requestListPage;
    }

    getSurveyPage() {
        return this.surveyPage;
    }

}