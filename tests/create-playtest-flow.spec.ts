import {test, expect} from '@playwright/test';
import { PageObjectManager } from '../pageobjects/PageObjectManager';
import singleSessionData from '../test-data/singleSessionPlaytestData.json';
import path from 'path';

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

singleSessionData.forEach((data) => {
    test(`Create a single session playtest for ${data.device} device with ${data.orientation} orientation`, async ({page}) => {
        // const context = await browser.newContext({storageState: path.resolve(__dirname, '../cookies/storageGameDevLogin.json')});
        // const page = await context.newPage();
        
        // await page.goto('https://ptweb.lysto.io/dashboard', { waitUntil: 'networkidle' });

        await page.goto('https://ptweb.lysto.io/', { waitUntil: 'networkidle' });
        await expect(page).toHaveTitle("Lysto Playtest");
    
        const pageObjectManager = new PageObjectManager(page);
        const loginPage = pageObjectManager.getLoginPage();
        await loginPage.clickGameDevLink();
        await test.step("Enter emailId and click Login button", async () => {
            await loginPage.useTestLogin("kiran@emerson.com");
        });
        
        const dashboardPage = pageObjectManager.getDashboardPage();
        // await dashboardPage.closeFtuePopupIfVisible();
        await dashboardPage.clickNewPlaytestButton();
        
        const createPlaytestPage = pageObjectManager.getCreatePlaytestPage();
        await createPlaytestPage.clickSingleSessionButton();

        const projectDetailsPage = pageObjectManager.getProjectDetailsPage();
        await projectDetailsPage.fillProjectDetails(data.device, data.orientation);

        const playtestSetupPage = pageObjectManager.getPlaytestSetupPage();
        await playtestSetupPage.fillPlaytestSetupDetails();

        const playersPage = pageObjectManager.getPlayersPage();
        // await page.pause();
        await playersPage.fillPlayersDetails(3, 25, 45, "Laos", ["Casino", "Fighting", "MOBA"]);
        await page.pause();
           
    });
});