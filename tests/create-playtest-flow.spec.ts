import { test, expect } from '@playwright/test';
import { PageObjectManager } from '../pageobjects/PageObjectManager.ts';
import singleSessionData from '../test-data/singleSessionPlaytestData.json';
import playtestData from '../test-data/data.json';
import { getCredits } from '../reusableFunctions/CreditsConfig.js';
import { readJson } from '../reusableFunctions/readJson.ts';



// test("Login as game dev - positive flow", async ({page}) => {
//     await page.goto('https://ptweb.lysto.io/', { waitUntil: 'networkidle' });
//     await expect(page).toHaveTitle("Lysto Playtest");

//     const pageObjectManager = new PageObjectManager(page);
//     const loginPage = pageObjectManager.getLoginPage();
//     await loginPage.clickGameDevLink();
//     await test.step("Enter emailId and click Login button", async () => {
//         await loginPage.useTestLogin("kiran@emerson.com");
//     });
//     await page.context().storageState({path: path.resolve(__dirname, '../cookies/storageGameDevLogin.json')});
// }); 

singleSessionData.forEach((data, i) => {
    test(`Create a single session playtest test case ${i + 1}`, async ({ page }) => {
        // const context = await browser.newContext({storageState: path.resolve(__dirname, '../cookies/storageGameDevLogin.json')});
        // const page = await context.newPage();

        // await page.goto('https://ptweb.lysto.io/dashboard', { waitUntil: 'networkidle' });

        await page.goto('https://studio.lysto.io', { waitUntil: 'networkidle' });
        await expect(page).toHaveTitle("Lysto Playtest");

        const pageObjectManager = new PageObjectManager(page);
        const loginPage = pageObjectManager.getLoginPage();
        await loginPage.clickGameDevLink();
        await test.step("Enter emailId and click Login button", async () => {
            await loginPage.useTestLogin("akshay@clips.ai");
        });

        const dashboardPage = pageObjectManager.getDashboardPage();
        // await dashboardPage.closeFtuePopupIfVisible();

        await test.step("Click on new playtest button", async () => {
            await dashboardPage.clickNewPlaytestButton();
        });

        const createPlaytestPage = pageObjectManager.getCreatePlaytestPage();
        await test.step("Click on single session button", async () => {
            await createPlaytestPage.clickSingleSessionButton();
        });

        const projectDetailsPage = pageObjectManager.getProjectDetailsPage();
        await projectDetailsPage.fillProjectDetails(data.device, data.orientation, data.gameLink);

        const playtestSetupPage = pageObjectManager.getPlaytestSetupPage();

        await playtestSetupPage.fillPlaytestSetupDetails(data.surveyNeeded, data.voiceRecordingNeeded);
        

        const playersPage = pageObjectManager.getPlayersPage();
        // await page.pause();
        const numberOfPlayers = 3;
        const minAge = 25;
        const maxAge = 45;
        const region = "Laos";
        const genres = ["Action", "Action-Adventure", "Adventure"];
        await playersPage.fillPlayersDetails(numberOfPlayers, minAge, maxAge, region, genres, data.isByop, data.isHeadphonesOptional);

        //verify the credits total
        await playersPage.creditsTotal.waitFor({ state: 'visible' });
        const creditsTotal = await playersPage.creditsTotal.textContent();
        let creditsexpected: number;
        if (data.isByop) {
            creditsexpected = await getCredits("byop", "none", numberOfPlayers, 1, data.voiceRecordingNeeded);
            creditsexpected = Math.round(creditsexpected * 100) / 100;
        }
        else {
            creditsexpected = await getCredits("playtest", "standard", numberOfPlayers, 1, data.voiceRecordingNeeded);
            creditsexpected = Math.round(creditsexpected * 100) / 100;
        }

        expect(Number(creditsTotal)).toEqual(creditsexpected);

        const surveyPage = pageObjectManager.getSurveyPage();
        if (data.surveyNeeded) {
            await playersPage.clickNextButton();
            await surveyPage.fillSurveyForm("https://docs.google.com/spreadsheets/d/1p18aKo8xIIDkMyj3CwptFobQRq3dhPbAOK1e4gpJj58/edit?usp=sharing");
            await surveyPage.clickFinishButton();
        }
        else {
            await playersPage.clickFinishButton();
        }

        //verify the credit total popup
        await playersPage.creditTotalPopup.waitFor({ state: 'visible' });
        const creditTotalPopup = await playersPage.creditTotalPopup.textContent();
        expect(Number(creditTotalPopup)).toEqual(creditsexpected);

        //click on create request button
        await playersPage.clickCreateRequestButton();

        //click on go to dashboard button
        await playersPage.clickGoToDashboardButton();

        //click on playtests from nav bar
        const navbar = pageObjectManager.getNavbar();
        await navbar.clickPlaytests();

        //verify game dev is able to search the playtest
        const requestListPage = pageObjectManager.getRequestListPage();
        const filePath = './test-data/data.json';
        const playtestData = readJson(filePath);
        const isVisible = await requestListPage.searchPlaytest(playtestData.playtestName);
        expect(isVisible).toBe(true);

        await requestListPage.clickonPlaytestCard();
        await page.waitForTimeout(3000);

    });
});