import { test, expect } from '@playwright/test';

// SOLFAC-292: inside a container that scrolls, the tip opens in the top layer and the container does not cut it.
test.describe('UaiTooltip - Storybook', () => {
  test('the tip is not cut by a scrolling container around it', async ({ page }) => {
    await page.goto('/iframe.html?id=uai-components-tooltip--in-scrolling-container&viewMode=story');
    const container = page.locator('[data-test="scrolling-container"]');
    const tip = page.locator('uai-tooltip').locator('.tooltip__tip');
    await expect(tip).toHaveClass(/tooltip__tip--visible/);
    await expect(tip).toHaveCSS('opacity', '1');

    const box = await tip.boundingBox();
    const frame = await container.boundingBox();
    expect(box && frame).toBeTruthy();
    // Right of the icon, as right-center asks: most of the tip is beyond the container's edge.
    const edge = frame!.x + frame!.width;
    expect(box!.x + box!.width).toBeGreaterThan(edge);

    // Beyond the container's edge, what is drawn is the tip (inside its shadow root), not the page behind a clipped box.
    const hit = await page.evaluate(
      ({ x, y }) => {
        // The tip ignores the pointer (pointer-events: none): for the hit test only, let it be found; a clipped part
        // of it is still not drawn there, so the page behind is what the point hits.
        const tooltip = document.querySelector('uai-tooltip');
        (tooltip?.shadowRoot?.querySelector('.tooltip__tip') as HTMLElement | null)?.style.setProperty(
          'pointer-events',
          'auto',
        );
        // Down through the shadow roots at that point: is any level the tip?
        let element = document.elementFromPoint(x, y);
        while (element) {
          if (element.closest('.tooltip__tip')) return true;
          const inner = element.shadowRoot?.elementFromPoint(x, y);
          if (!inner || inner === element) return false;
          element = inner;
        }
        return false;
      },
      { x: (edge + box!.x + box!.width) / 2, y: box!.y + box!.height / 2 },
    );
    expect(hit).toBe(true);
  });
});
