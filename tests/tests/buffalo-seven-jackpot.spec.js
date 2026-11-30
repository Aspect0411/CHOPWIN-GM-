import 'dotenv/config';
import { test } from '@playwright/test';

import GamePage from '../../pages/GamePage.js';
import { games } from '../../config/games.js';
import { loginAs } from '../helpers/login.js';

const market = process.env.MARKET || 'gambia';
const game = games.buffaloSevenJackpot;

test.describe(`${game.name} game`, () => {
  test.skip(
    !game.markets.includes(market),
    `${game.name} is not available in the "${market}" market`
  );

  test(`User can open and close the ${game.name} game`, async ({ page }) => {
    await loginAs(page, market);

    const gamePage = new GamePage(page, game);

    await gamePage.open();
    await gamePage.close();
  });
});
