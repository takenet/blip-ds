import { test, gotoStoryUrl, expect } from '../fixtures/storybook.fixture';

test.describe('UaiNavTree - Visual Regression', () => {
  for (const theme of ['light', 'dark']) {
    for (const story of ['states', 'group', 'icon-only']) {
      test(`${story} in the ${theme} theme`, async ({ page, storybook }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await gotoStoryUrl(
          page,
          `/iframe.html?id=uai-components-nav-tree--${story}&viewMode=story&globals=hasTheme:${theme}`,
        );
        await expect(storybook.root()).toHaveScreenshot(`uai-nav-tree-${story}-${theme}.png`);
      });
    }
  }
});
