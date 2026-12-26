import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Dismiss Foundry's tours of the setup screen. Foundry registers them (welcome, backups and others) a few seconds after
 * the page has loaded, and starts any not yet done. So, once they are registered, any showing is exited, until none has
 * shown for a while. (Their progress cannot be saved here: on the setup screen, which has no user, `core.tourProgress`
 * refuses to be set.)
 * @param page - A page on the setup screen
 */
export async function dismissTours(page: Page): Promise<void> {
  const overlay = page.locator('.tour-overlay');
  await expect(async () => {
    const registered = await page.evaluate(() => {
      foundry.nue.Tour.activeTour?.exit();
      return game.tours.size;
    });
    expect(registered).toBeGreaterThan(0);
    await expect(overlay).toHaveCount(0);
    await page.waitForTimeout(2_000);
    await expect(overlay).toHaveCount(0, { timeout: 0 });
  }).toPass({ timeout: 30_000 });
}
