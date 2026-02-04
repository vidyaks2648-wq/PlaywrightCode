import { test, expect } from '@playwright/test';
import { PageObjectManager } from '../pageobjects/PageObjectManager';
import surveyData from '../test-data/surveyData.json';
import { getCredits } from '../reusableFunctions/CreditsConfig.js';
import { readJson } from '../reusableFunctions/readJson.ts';

surveyData.forEach((surveyData, i) => {
    test(`Create a survey only playtest test case ${i + 1}`, async ({ page }) => {
        await page.goto('https://studio.lysto.io', { waitUntil: 'networkidle' });
        await expect(page).toHaveTitle("Lysto Playtest");

        const pageObjectManager = new PageObjectManager(page);
        const loginPage = pageObjectManager.getLoginPage();
        await loginPage.clickGameDevLink();
        await test.step("Enter emailId and click Login button", async () => {
            await loginPage.useTestLogin("akshay@clips.ai");
        });

        //click on new playtest button
        const dashboardPage = pageObjectManager.getDashboardPage();
        await dashboardPage.clickNewPlaytestButton();

        //click on survey button
        const createPlaytestPage = pageObjectManager.getCreatePlaytestPage();
        await createPlaytestPage.clickSurveyButton();

        //fill project details for survey only
        const projectDetailsPage = pageObjectManager.getProjectDetailsPage();
        await projectDetailsPage.fillProjectDetailsForSurveyOnly(surveyData.device);

        //fill survey instruction
        const surveySetupPage = pageObjectManager.getSurveySetupPage();
        await surveySetupPage.fillSurveyInstruction("Test the game");
        await surveySetupPage.clickNextButton();

        //fill players details
        const playersPage = pageObjectManager.getPlayersPage();
        const numberOfPlayers = 3;
        const minAge = 25;
        const maxAge = 45;
        const region = "Laos";
        const genres = ["Action", "Action-Adventure", "Adventure"];
        await playersPage.fillPlayersDetails(numberOfPlayers, minAge, maxAge, region, genres, surveyData.isByop);

        //verify the credits total
        await playersPage.creditsTotal.waitFor({ state: 'visible' });
        const creditsTotal = await playersPage.creditsTotal.textContent();
        let creditsexpected: number;
        if (surveyData.isByop) {
            creditsexpected = await getCredits("byop_survey", "none", numberOfPlayers, 1, false);
        }
        else {
            creditsexpected = await getCredits("survey", "standard", numberOfPlayers, 1, false);
        }

        expect(Number(creditsTotal)).toEqual(creditsexpected);

        //click on next button
        await playersPage.clickNextButton();

        //fill survey form
        const surveyPage = pageObjectManager.getSurveyPage();
        await surveyPage.fillSurveyForm("https://docs.google.com/spreadsheets/d/1p18aKo8xIIDkMyj3CwptFobQRq3dhPbAOK1e4gpJj58/edit?usp=sharing");
        await surveyPage.clickFinishButton();

        //verify the credit total popup
        await playersPage.creditTotalPopup.waitFor({ state: 'visible' });
        const creditTotalPopup = await playersPage.creditTotalPopup.textContent();
        expect(Number(creditTotalPopup)).toEqual(creditsexpected);

        //click on create request button
        await playersPage.clickCreateRequestButton();

        //click on playtests from nav bar
        const navbar = pageObjectManager.getNavbar();
        await navbar.clickPlaytests();

        //verify game dev is able to search the playtest
        const requestListPage = pageObjectManager.getRequestListPage();
        const filePath = './test-data/data.json';
        const playtestData = readJson(filePath);
        const isVisible = await requestListPage.searchPlaytest(playtestData.playtestName);
        expect(isVisible).toBe(true);

        //click on playtest card
        await requestListPage.clickonPlaytestCard();
        await page.waitForTimeout(3000);

    });
});

