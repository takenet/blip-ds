import { test, gotoStoryUrl, expect } from '../fixtures/storybook.fixture';

test.describe('UaiUpload - Visual Regression', () => {
  for (const story of ['states', 'row-layout']) {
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
