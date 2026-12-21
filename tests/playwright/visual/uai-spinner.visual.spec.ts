import { test, gotoStoryUrl, expect } from '../fixtures/storybook.fixture';

test.describe('UaiSpinner - Visual Regression', () => {
  for (const story of ['shapes', 'colors', 'sizes']) {
    for (const theme of ['light', 'dark']) {
      test(`${story} in ${theme}`, async ({ page, storybook }) => {
        await gotoStoryUrl(
          page,
          `/iframe.html?id=uai-components-spinner--${story}&viewMode=story&globals=hasTheme:${theme}`,
        );
        await expect(storybook.root().locator('uai-spinner').first()).toBeVisible();
        await expect(storybook.root()).toHaveScreenshot(`uai-spinner-${story}-${theme}.png`, {
          maxDiffPixels: 10,
          maxDiffPixelRatio: 0,
        });
      });
    }
  }
});
