import { test, expect, gotoStoryUrl } from '../fixtures/storybook.fixture';

test.describe('Badge - Visual Regression', () => {
  test('default state', async ({ storybook }) => {
    await storybook.screenshotStory('bds-components-deprecated-badge--properties', 'badge-default');
  });
});
