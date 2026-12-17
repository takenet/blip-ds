import { test, expect, gotoStoryUrl } from '../fixtures/storybook.fixture';

test.describe('NavTree - Visual Regression', () => {
  test('default state', async ({ storybook }) => {
    await storybook.screenshotStory('bds-components-deprecated-nav-tree--properties', 'nav-tree-default');
  });
});
