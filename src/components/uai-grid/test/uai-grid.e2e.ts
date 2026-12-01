import { newE2EPage } from '@stencil/core/testing';

describe('uai-grid layout', () => {
  it('renders equal-width columns from equal 12-column spans', async () => {
    const page = await newE2EPage({
      html: `
        <uai-grid container flex-wrap="wrap">
          <uai-grid xxs="4">Column 1</uai-grid>
          <uai-grid xxs="4">Column 2</uai-grid>
          <uai-grid xxs="4">Column 3</uai-grid>
        </uai-grid>
      `,
    });

    await page.waitForChanges();
    const widths = await page.evaluate(() =>
      Array.from(document.querySelectorAll('uai-grid > uai-grid')).map(
        (column) => column.getBoundingClientRect().width,
      ),
    );

    expect(widths).toHaveLength(3);
    expect(widths[0]).toBeGreaterThan(0);
    expect(widths[0]).toBeCloseTo(widths[1], 1);
    expect(widths[1]).toBeCloseTo(widths[2], 1);
  });

  it('uses the UAI content width for the default container and keeps fluid wider', async () => {
    const page = await newE2EPage({
      html: `
        <uai-grid id="default-container" container></uai-grid>
        <uai-grid id="fluid-container" container-fluid></uai-grid>
      `,
    });

    await page.setViewport({ width: 1440, height: 900 });
    await page.waitForChanges();
    const widths = await page.evaluate(() => ({
      default: document.querySelector('#default-container').getBoundingClientRect().width,
      fluid: document.querySelector('#fluid-container').getBoundingClientRect().width,
    }));

    expect(widths.default).toBe(1112);
    expect(widths.fluid).toBe(1328);
  });

  it('allows the runtime UAI content-width token to override the default', async () => {
    const page = await newE2EPage({
      html: `
        <div style="--uai-width-content: 1100px">
          <uai-grid id="token-container" container></uai-grid>
        </div>
      `,
    });

    await page.setViewport({ width: 1440, height: 900 });
    await page.waitForChanges();
    const width = await page.evaluate(() =>
      document.querySelector('#token-container').getBoundingClientRect().width,
    );

    expect(width).toBe(1100);
  });

  it('resolves spacing and legacy background aliases from UAI theme tokens', async () => {
    const page = await newE2EPage({
      html: `
        <div style="--uai-spacing-md: 20px; --uai-surface-background: rgb(1, 2, 3)">
          <uai-grid gap="2" bg-color="$color-surface-1">Content</uai-grid>
        </div>
      `,
    });

    await page.waitForChanges();
    const styles = await page.evaluate(() => {
      const grid = document.querySelector('uai-grid');
      return {
        gap: getComputedStyle(grid).gap,
        backgroundColor: getComputedStyle(grid).backgroundColor,
      };
    });

    expect(styles.gap).toBe('20px');
    expect(styles.backgroundColor).toBe('rgb(1, 2, 3)');
  });

  it('Scenario: Reordenação por teclado, cursor grab e movimento reduzido em type="draggable"', async () => {
    const page = await newE2EPage();
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.setContent(`
      <div data-uai-theme="light" style="padding: 32px">
        <uai-grid id="stack" direction="column" gap="2" sortable>
          <uai-grid id="first-row" type="draggable" max-items="2">
            <div>Card 1</div>
          </uai-grid>
          <uai-grid id="second-row" type="draggable" max-items="2">
            <div>Card 2</div>
          </uai-grid>
        </uai-grid>
      </div>
    `);

    await page.waitForChanges();
    const reorderSpy = await page.spyOnEvent('uaiReorder');

    const handleStyles = await page.$eval('#first-row >>> .grid-draggable__handle', (el) => {
      const cs = getComputedStyle(el);
      return { cursor: cs.cursor, transitionDuration: cs.transitionDuration };
    });
    expect(handleStyles.cursor).toBe('grab');
    expect(
      handleStyles.transitionDuration.split(',').every((v) => v.trim() === '0s' || v.trim() === '0ms'),
    ).toBe(true);

    await page.$eval('#first-row >>> .grid-draggable__handle', (el: HTMLElement) => el.focus());
    await page.keyboard.down('Alt');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.up('Alt');
    await page.waitForChanges();

    expect(reorderSpy).toHaveReceivedEventDetail({ fromIndex: 0, toIndex: 1 });
    const order = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#stack > uai-grid')).map((el) => el.id),
    );
    expect(order).toEqual(['second-row', 'first-row']);
  });

  it('Scenario: Slot do draggable sem padding, botão + só no hover ou no foco e card sem hover no modo draggable', async () => {
    const page = await newE2EPage();
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
    await page.setContent(`
      <div data-uai-theme="light" style="padding: 48px; width: 560px">
        <uai-grid id="stack" direction="column" gap="2" sortable>
          <uai-grid id="first-row" type="draggable">
            <uai-card id="card" heading="Card 1" clickable>Corpo 1</uai-card>
          </uai-grid>
          <uai-grid id="second-row" type="draggable">
            <div style="height: 80px">Card 2</div>
          </uai-grid>
        </uai-grid>
        <button id="outside" type="button">Fora</button>
      </div>
    `);
    await page.addStyleTag({ content: 'uai-card::part(card) { transition: none !important; } uai-grid::part(add-button), uai-grid::part(drag-handle) { transition: none !important; }' });
    await page.waitForChanges();

    const cardBox = () =>
      page.$eval('#card', (el) => {
        const rect = el.getBoundingClientRect();
        const row = document.querySelector('#first-row').getBoundingClientRect();
        return { left: rect.left - row.left, width: rect.width };
      });
    const addOpacity = (id: string) =>
      page.$eval(`#${id} >>> .grid-draggable__add`, (el) => getComputedStyle(el).opacity);

    const rest = await cardBox();
    expect(await addOpacity('first-row')).toBe('0');

    await page.hover('#card');
    expect(await cardBox()).toEqual(rest);
    expect(await addOpacity('first-row')).toBe('1');
    const cardHoverStyles = await page.evaluate(() => {
      const card = document.querySelector('#card');
      const surface = card.shadowRoot.querySelector('.card');
      const cs = getComputedStyle(surface);
      return { transform: cs.transform, boxShadow: cs.boxShadow, cursor: getComputedStyle(card).cursor };
    });
    expect(cardHoverStyles).toEqual({ transform: 'none', boxShadow: 'none', cursor: 'default' });

    await page.$eval('#first-row', (el) => el.setAttribute('data-uai-dragging', 'true'));
    await page.$eval('#stack', (el) => el.setAttribute('data-uai-sorting', 'true'));
    await page.waitForChanges();
    expect(await addOpacity('first-row')).toBe('0');
    expect(await page.$eval('#second-row', (el) => getComputedStyle(el).pointerEvents)).toBe('none');
    expect(await page.$eval('#first-row >>> .grid-draggable__handle', (el) => getComputedStyle(el).opacity)).toBe('1');

    await page.$eval('#first-row', (el) => el.removeAttribute('data-uai-dragging'));
    await page.$eval('#stack', (el) => el.removeAttribute('data-uai-sorting'));
    await page.hover('#outside');
    await page.$eval('#second-row >>> .grid-draggable__handle', (el: HTMLElement) => el.focus());
    await page.waitForChanges();
    expect(await addOpacity('second-row')).toBe('1');
  });
});

