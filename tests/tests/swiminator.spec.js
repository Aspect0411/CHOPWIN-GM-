import 'dotenv/config';
import { test, expect } from '@playwright/test';
import LoginPage from '../../pages/LoginPage.js';
import { markets } from '../../config/markets.js';

const market = process.env.MARKET || 'gambia';
const credentials = markets[market]

test('User can open Swiminator game', async ({ page }) => {
    const login = new LoginPage(page);

    //LOGIN
    await login.navigate();
    await login.openLoginForm();
    await login.login(credentials.phone, credentials.password);



    if (market === 'sierraLeone') {

        // Return to homepage
        await page.goto('https://www.chopwin.sl/', {
            waitUntil: 'domcontentloaded',
            timeout: 30000
        });

        // Open Swiminator
        await page.locator('.play-btn').first().click({
            force: true
        });

        // Verify Swiminator page opened
        await expect(page).toHaveURL(
            /\/casino\/game\/swiminator/,
            {
                timeout: 30000
            }
        );

        const closeButton = page.getByRole('button', {
            name: 'Swiminator',
            exact: true
        }).first();

        if (await closeButton.isVisible().catch(() => false)) {
            await closeButton.click();
        }
    }
else if (market === 'uganda') {

    // Open Swiminator
    await page.getByRole('button', {
      name: 'Swiminator',
      exact: true
    }).first().click();

    // Verify Swiminator game opened
    await expect(
      page.locator('iframe[title="game-frame"]')
    ).toBeVisible({
      timeout: 30000
    });

  } else {

    // Gambia
    await page.getByRole('link', {
      name: 'swiminator'
    }).click();

    // Start real play
    await page.getByRole('button', {
      name: 'Real Play'
    }).first().click();

    // Verify Swiminator page opened
    await expect(page).toHaveURL(
      /\/casino\/game\/swiminator/,
      {
        timeout: 30000
      }
    );

    // Close the game
    const closeButton = page.getByRole('button', {
      name: 'Close'
    }).first();

    if (await closeButton.isVisible().catch(() => false)) {
      await closeButton.click();
    }
  }

})
