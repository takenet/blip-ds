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

  test('inside a modal: out of view it keeps following; closed by its X, the tooltip closes and stops measuring', async ({
    page,
  }) => {
    await page.goto('/iframe.html?id=uai-components-tooltip--in-scrolling-modal&viewMode=story');
    const tooltip = page.locator('uai-tooltip');
    const layer = tooltip.locator('.tooltip__layer');
    await expect(tooltip.locator('.tooltip__tip')).toHaveCSS('opacity', '1');
    // Scrolled out of view the trigger still has a box: the tooltip stays open.
    await page.locator('uai-modal').evaluate((modal) => {
      (modal.shadowRoot!.querySelector('.modal__body') as HTMLElement).scrollTop = 600;
    });
    await page.waitForTimeout(300);
    expect(await layer.evaluate((element) => element.matches(':popover-open'))).toBe(true);
    // Count the reads of the trigger's box from here on.
    await tooltip.evaluate((element) => {
      const wrapper = element.shadowRoot!.querySelector('.tooltip__wrapper') as HTMLElement & { reads?: number };
      wrapper.reads = 0;
      const read = wrapper.getBoundingClientRect.bind(wrapper);
      wrapper.getBoundingClientRect = () => {
        wrapper.reads! += 1;
        return read();
      };
    });
    await page.locator('uai-modal').locator('[part="close"]').click();
    await expect.poll(() => layer.evaluate((element) => element.matches(':popover-open'))).toBe(false);
    const reads = () =>
      tooltip.evaluate(
        (element) => (element.shadowRoot!.querySelector('.tooltip__wrapper') as HTMLElement & { reads: number }).reads,
      );
    const settled = await reads();
    await page.waitForTimeout(300);
    expect(await reads()).toBe(settled);
  });

  test('Escape closes the tooltip first; the modal below closes on the next one', async ({ page }) => {
    await page.goto('/iframe.html?id=uai-components-tooltip--in-scrolling-modal&viewMode=story');
    const tooltip = page.locator('uai-tooltip');
    const tip = tooltip.locator('.tooltip__tip');
    const dialogOpen = () =>
      page.locator('uai-modal').evaluate((modal) => !!modal.shadowRoot!.querySelector('dialog')?.open);
    await expect(tip).toHaveCSS('opacity', '1');
    await page.keyboard.press('Escape');
    await expect(tip).not.toHaveClass(/tooltip__tip--visible/);
    expect(await dialogOpen()).toBe(true);
    await page.keyboard.press('Escape');
    await expect.poll(dialogOpen).toBe(false);
  });
});
