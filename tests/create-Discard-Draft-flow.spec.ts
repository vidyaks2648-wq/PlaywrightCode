import { test, expect } from '@playwright/test';
import { PageObjectManager } from '../pageobjects/PageObjectManager.ts';
import { getBaseUrl, type Environment } from '../config/environment.config.ts';
import { getCredits } from '../reusableFunctions/CreditsConfig.ts';
import DraftData from '../test-data/DraftData.json';
import { handleAlertPopup } from '../reusableFunctions/HanldeAlertPopup.ts';
import { readJson } from '../reusableFunctions/readJson.ts';

DraftData.forEach((data, i) => {
    test.only(`Create a discard request flow ${data.playtest_type}`, async ({ page }) => {
        // Get environment from process.env or default to TEST
        const envVar = process.env.ENVIRONMENT || process.env.environment || process.env.Environment || 'TEST';
        const environment = envVar.toUpperCase() as Environment;
        const baseUrl = getBaseUrl(environment);
        await page.goto(baseUrl, { waitUntil: 'networkidle' });
        await expect(page).toHaveTitle("Lysto Playtest");

        const pageObjectManager = new PageObjectManager(page);

        //click on login button
        const loginPage = pageObjectManager.getLoginPage();
        await loginPage.clickGameDevLink();
        await test.step("Enter emailId and click Login button", async () => {
            await loginPage.useTestLogin("akshay@clips.ai");
        });

        //click on new playtest button
        const dashboardPage = pageObjectManager.getDashboardPage();
        await dashboardPage.clickNewPlaytestButton();

        //click on single session button
        const createPlaytestPage = pageObjectManager.getCreatePlaytestPage();
        switch (data.playtest_type) {
            case "single_session":
                await createPlaytestPage.clickSingleSessionButton();
                break;
            case "longitudinal":
                await createPlaytestPage.clickLongitudinalButton();
                break;
            case "multi_session":
                await createPlaytestPage.clickMultiSessionButton();
                break;
            case "survey":
                await createPlaytestPage.clickSurveyButton();
                break;
            case "concept_test":
                await createPlaytestPage.clickConceptButton();
                break;
        }

        //fill project details
        const projectDetailsPage = await pageObjectManager.getProjectDetailsPage();
        if (data.playtest_type === "single_session" || data.playtest_type === "longitudinal" || data.playtest_type === "multi_session") {
            await projectDetailsPage.fillProjectDetails(data.device, data.orientation, data.gameLink);
        }
        else if (data.playtest_type === "survey") {
            const platforms = [data.device];
            await projectDetailsPage.fillProjectDetailsForSurveyOnly(platforms);
        }
        else if (data.playtest_type === "concept_test") {
            const platforms = [data.device];
            await projectDetailsPage.fillProjectDetailsForConceptTest(platforms, data.gameLink[0], data.orientation);
        }
        //fill playtest setup details
        const playtestSetupPage = await pageObjectManager.getPlaytestSetupPage();
        if (data.playtest_type === "single_session" || data.playtest_type === "longitudinal" || data.playtest_type === "multi_session") {
            await playtestSetupPage.fillPlaytestSetupDetails(data.surveyNeeded, data.voiceRecordingNeeded, data.numberOfSessions, data.playtest_type === "multi_session");
        }
        else if (data.playtest_type === "survey") {
            const surveySetupPage = await pageObjectManager.getSurveySetupPage();
            await surveySetupPage.fillSurveyInstruction("Test the game");
            await surveySetupPage.clickNextButton();
        }
        else if (data.playtest_type === "concept_test") {
            const conceptPlaytestSetupPage = await pageObjectManager.getConceptPlaytestSetupPage();
            await conceptPlaytestSetupPage.fillConceptPlaytestSetupDetails();
            await conceptPlaytestSetupPage.clickNextButton();
        }

        //fill players details
        const playersPage = await pageObjectManager.getPlayersPage();
        await playersPage.fillPlayersDetails(data.numberOfPlayers, data.minAge, data.maxAge, data.region, data.genres, data.isByop, data.isHeadphonesOptional);

        //verify the credits total
        await playersPage.creditsTotal.waitFor({ state: 'visible' });
        const creditsTotal = await playersPage.creditsTotal.textContent();
        let playtestType: string = "playtest";
        if (data.playtest_type === "single_session" || data.playtest_type === "longitudinal" || data.playtest_type === "multi_session") {
            playtestType = "playtest";
        }
        else if (data.playtest_type === "survey") {
            playtestType = "survey";
        }
        else if (data.playtest_type === "concept_test") {
            playtestType = "concept_test";
        }

        let creditsexpected: number;
        if (data.isByop) {
            creditsexpected = await getCredits("byop", data.targetingType, data.numberOfPlayers, data.numberOfSessions, data.voiceRecordingNeeded);
        }
        else {
            creditsexpected = await getCredits(playtestType, data.targetingType, data.numberOfPlayers, data.numberOfSessions, data.voiceRecordingNeeded);
        }
        expect(Number(creditsTotal)).toEqual(creditsexpected);

        if (data.surveyNeeded) {
            await playersPage.clickNextButton();
            const surveyPage = await pageObjectManager.getSurveyPage();
            await surveyPage.fillSurveyForm("https://docs.google.com/spreadsheets/d/1p18aKo8xIIDkMyj3CwptFobQRq3dhPbAOK1e4gpJj58/edit?usp=sharing");
        }

        // click on discard button
        await playersPage.clickDiscardButton();
        await playersPage.clickDiscardConfirmationButton();

        // handle alert popup
        await handleAlertPopup(page);

        //click on playtests from nav bar
        const navbar = await pageObjectManager.getNavbar();
        await navbar.clickPlaytests();

        //verify game dev is able to search the playtest
        // Read the playtest name after it was generated during the test
        const filePath = './test-data/data.json';
        const playtestData = readJson(filePath);
        const playtestName = playtestData.playtestName;
        const requestListPage = await pageObjectManager.getRequestListPage();
        const isVisible = await requestListPage.searchPlaytest(playtestName);
        expect(isVisible).toBe(false);


    });
});