import { expect } from '@playwright/test';

import LoginPage from '../../pages/LoginPage.js';
import { markets } from '../../config/markets.js';

/**
 * Logs in with the credentials for the active market and waits until the
 * login form is dismissed, so the session is ready before a spec opens a
 * game.
 */
export async function loginAs(page, market = process.env.MARKET || 'gambia') {
  const credentials = markets[market];
  const login = new LoginPage(page);

  await login.navigate();
  await login.openLoginForm();
  await login.login(credentials.phone, credentials.password);

  await expect(login.phoneInput).toBeHidden({ timeout: 20000 });
}
