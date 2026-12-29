import { join } from 'node:path';
import { ICON_FONT_URL } from '../../../src/utils/uai-icon-font';
import { test, gotoStoryUrl, expect } from '../fixtures/storybook.fixture';

// The panel opens in the top layer, so the whole page is captured instead of the story root.
// Motion is reduced so the screenshot never catches the open animation.
test.describe('UaiDropdown - Visual Regression', () => {
  test.beforeEach(async ({ page }) => {
    // The shared fixture predates the search and check glyph mappings in blip-tokens 2.10.0.
    await page.route(ICON_FONT_URL, (route) =>
      route.fulfill({
        path: join(__dirname, '../fixtures/assets/uai-icon-2.10.0.woff2'),
        contentType: 'font/woff2',
        headers: { 'access-control-allow-origin': '*' },
      }),
    );
  });

  for (const theme of ['light', 'dark']) {
    test(`opened dropdown in the ${theme} theme`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await gotoStoryUrl(page, `/iframe.html?id=uai-components-dropdown--opened&viewMode=story&globals=hasTheme:${theme}`);
      await expect(page.locator('uai-dropdown')).toHaveJSProperty('open', true);
      await expect(page).toHaveScreenshot(`uai-dropdown-opened-${theme}.png`);
    });
  }
});
