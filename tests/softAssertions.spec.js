import { test, expect } from '@playwright/test'
import { execPath } from 'process';

test('soft assertions', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/index.html');

    //hard assertions
    await expect(page).toHaveTitle('STORE');
    await expect(page).toHaveURL('https://www.demoblaze.com/index.html');
    await expect(page.locator('//*[@class="navbar-brand"]')).toBeVisible();

    //soft assertions
    await expect.soft(page).toHaveTitle('store');
    await expect.soft(page).toHaveURL('https://www.demoblaze.com/index.html');
    await expect.soft(page.locator('//*[@class="navbar-brand"]')).toBeVisible();

})