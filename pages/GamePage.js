import { expect } from '@playwright/test';

/**
 * Opens and closes a casino game from the casino home page.
 *
 * The game is selected from its card, not by navigating straight to the
 * game URL. The play button is scoped to that card so the test cannot
 * accidentally open whichever game happens to be first.
 */
export default class GamePage {
  constructor(page, game) {
    this.page = page;
    this.game = game;

    this.gameCard = page
      .locator('.game-card__frame')
      .filter({ hasText: game.cardName || game.name })
      .first();

    this.playButton = this.gameCard.locator('.play-btn').first();

    this.closeButton = page
      .locator('button[aria-label="Close"]')
      .first();

    // When a game is launched inline, its panel header has a close icon
    // next to the game title.
    this.panelCloseButton = page
      .locator('h1 + svg')
      .first();

    // The provider iframe uses either `game-frame` or the game's card name.
    const frameTitles = ['game-frame', game.cardName || game.name];

    const frameSelector = [...new Set(frameTitles)]
      .map((title) => `iframe[title="${title}"]`)
      .join(', ');
      
    this.gameFrame = page.locator(frameSelector);
  }

  async open() {
    const response = await this.page.goto('/casino', {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });

    if (response && response.status() >= 400) {
      throw new Error(
        `Unable to open the casino home page: HTTP ${response.status()}`
      );
    }

    await this.findGameCard();

    await this.gameCard.scrollIntoViewIfNeeded();
    await this.gameCard.hover();

    await expect(
      this.playButton
   //   `The play button for ${this.game.name} should be visible after hovering its card`
    ).toBeVisible({ timeout: 10000 });

    // Use force so a promotional modal cannot intercept the card click.
    await this.playButton.click({ force: true });

    await expect(
      this.gameFrame
    //  `${this.game.name} should load after clicking its home page play button`
    ).toBeVisible({ timeout: 30000 });
  }

  async findGameCard() {
    // The casino home page lazy-loads later rows, so scroll until the
    // requested card is mounted.
    for (let attempt = 0; attempt < 20; attempt += 1) {
      if (await this.gameCard.count()) {
        return;
      }

      await this.page.evaluate(() => window.scrollBy(0, window.innerHeight));
      await this.page.waitForTimeout(500);
    }

    throw new Error(
      `Could not find the "${this.game.name}" card on the casino home page.`
    );
  }

  async close() {
    // A game can be presented in a full-screen overlay and/or an inline
    // panel, so keep closing until the provider iframe is gone.
    for (let attempt = 0; attempt < 3; attempt += 1) {
      if (await this.gameFrame.isHidden().catch(() => true)) {
        return;
      }

      // The overlay close control is mounted only once the provider
      // iframe has finished loading, so wait for it on the first pass.
      const overlayCloseReady = await this.closeButton
        .waitFor({
          state: 'visible',
          timeout: attempt === 0 ? 15000 : 1000,
        })
        .then(() => true)
        .catch(() => false);

      if (overlayCloseReady) {
        await this.closeButton.click();
      } else if (await this.panelCloseButton.isVisible().catch(() => false)) {
        await this.panelCloseButton.click();
      } else {
        // Some providers render an icon-only close control, so fall back
        // to the keyboard shortcut for the game modal.
        await this.page.keyboard.press('Escape');
      }

      await this.page.waitForTimeout(1000);
    }

    await expect(
      this.gameFrame
     // `${this.game.name} should close when the close control is used`
    ).toBeHidden({ timeout: 15000 });
  }
}



//can you completely replace Epic666 to Spin? so like change  the spec file to spin