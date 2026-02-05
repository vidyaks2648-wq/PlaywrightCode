import { Page } from '@playwright/test';

export async function handleAlertPopup(page: Page): Promise<void> {
    await page.on('dialog', async (dialog) => {
        await dialog.accept();
    });
}
