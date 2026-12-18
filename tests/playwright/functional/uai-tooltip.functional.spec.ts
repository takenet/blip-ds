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

  test('inside a modal, the tip follows its trigger when the modal body scrolls', async ({ page }) => {
    await page.goto('/iframe.html?id=uai-components-tooltip--in-scrolling-modal&viewMode=story');
    const tooltip = page.locator('uai-tooltip');
    const tip = tooltip.locator('.tooltip__tip');
    await expect(tip).toHaveCSS('opacity', '1');
    const offset = () =>
      tooltip.evaluate((element) => {
        const trigger = element.shadowRoot!.querySelector('.tooltip__trigger')!.getBoundingClientRect();
        const box = element.shadowRoot!.querySelector('.tooltip__tip')!.getBoundingClientRect();
        return { x: Math.round(box.left - trigger.left), y: Math.round(box.top - trigger.top), top: trigger.top };
      });
    const before = await offset();
    // The body scrolls inside the modal's shadow root: its scroll does not reach the window.
    await page.locator('uai-modal').evaluate((modal) => {
      const body = modal.shadowRoot!.querySelector('.modal__body') as HTMLElement;
      body.scrollTop = 40;
    });
    await expect.poll(async () => (await offset()).top).not.toBe(before.top);
    await expect
      .poll(async () => {
        const after = await offset();
        return [after.x, after.y];
      })
      .toEqual([before.x, before.y]);
  });

  test('a quick show and hide sequence leaves nothing open', async ({ page }) => {
    await page.goto('/iframe.html?id=uai-components-tooltip--playground&viewMode=story');
    const tooltip = page.locator('uai-tooltip');
    await tooltip.evaluate(async (element: HTMLUaiTooltipElement) => {
      await element.visible();
      await element.invisible();
      await element.visible();
      await element.invisible();
    });
    const layer = tooltip.locator('.tooltip__layer');
    await expect.poll(() => layer.evaluate((element) => element.matches(':popover-open'))).toBe(false);
    await tooltip.evaluate((element: HTMLUaiTooltipElement) => element.visible());
    await expect.poll(() => layer.evaluate((element) => element.matches(':popover-open'))).toBe(true);
  });

  test('on a uai-nav-tree rail, Escape hides the tooltip of the focused item and keeps the focus', async ({ page }) => {
    await page.goto('/iframe.html?id=uai-components-nav-tree--icon-only&viewMode=story');
    const item = page.locator('uai-nav-tree').first();
    await item.waitFor();
    await page.keyboard.press('Tab');
    const tip = item.locator('uai-tooltip .tooltip__tip');
    await expect(tip).toHaveClass(/tooltip__tip--visible/);
    await page.keyboard.press('Escape');
    await expect(tip).not.toHaveClass(/tooltip__tip--visible/);
    const focused = await item.evaluate((element) => element.shadowRoot!.activeElement?.getAttribute('role'));
    expect(focused).toBe('treeitem');
  });
});
