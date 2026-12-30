import { join } from 'node:path';
import { ICON_FONT_URL } from '../../../src/utils/uai-icon-font';
import { test, gotoStoryUrl, expect } from '../fixtures/storybook.fixture';

test.describe('UaiUpload - Visual Regression', () => {
  test.use({ viewport: { width: 488, height: 1280 } });

  test.beforeEach(async ({ page }) => {
    // The shared fixture predates the upload and trash glyph mappings in blip-tokens 2.10.0.
    await page.route(ICON_FONT_URL, (route) =>
      route.fulfill({
        path: join(__dirname, '../fixtures/assets/uai-icon-2.10.0.woff2'),
        contentType: 'font/woff2',
        headers: { 'access-control-allow-origin': '*' },
      }),
    );
  });

  for (const story of ['states', 'row-layout', 'loading-first']) {
    for (const theme of ['light', 'dark']) {
      test(`${story} in ${theme}`, async ({ page, storybook }) => {
        await gotoStoryUrl(
          page,
          `/iframe.html?id=uai-components-upload--${story}&viewMode=story&globals=hasTheme:${theme}`,
        );
        const uploads = storybook.root().locator('uai-upload');
        await expect(uploads.first()).toBeVisible();
        if (story === 'row-layout') {
          await expect(uploads.locator('[part="list"]')).toHaveCount(2);
        }
        await expect(storybook.root()).toHaveScreenshot(`uai-upload-${story}-${theme}.png`);
      });
    }
  }
});
