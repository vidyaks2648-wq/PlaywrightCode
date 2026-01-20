import {test, expect} from '@playwright/test';
import { PageObjectManager } from '../pageobjects/PageObjectManager';

test.only("Create single session playtest", async ({page}) => {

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
    await page.pause();
   

});