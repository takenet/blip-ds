import { newE2EPage } from '@stencil/core/testing';

const rowStyle = (page, selector: string, pseudo: string | null = null) =>
  page.$eval(
    `${selector} >>> .list-item`,
    (element: HTMLElement, pseudoElement: string | null) => {
      const style = getComputedStyle(element, pseudoElement);
      return {
        background: style.backgroundColor,
        transition: style.transitionDuration,
        outlineStyle: style.outlineStyle,
        outlineWidth: style.outlineWidth,
      };
    },
    pseudo,
  );

describe('uai-list-item e2e', () => {
  it('reaches interactive rows with Tab, shows the focus ring and toggles with Space and Enter', async () => {
    const page = await newE2EPage({
      html: `<uai-list-item id="text" text="Só texto"></uai-list-item>
        <uai-list-item id="check" type-list="checkbox" value="01" text="Conversas"></uai-list-item>`,
    });
    const checked = await page.spyOnEvent('uaiChecked');
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => document.activeElement?.id)).toBe('check');
    const focused = await rowStyle(page, '#check');
    expect(focused.outlineStyle).toBe('solid');
    expect(focused.outlineWidth).toBe('2px');
    await page.keyboard.press('Space');
    await page.waitForChanges();
    expect(await page.$eval('#check', (item: HTMLUaiListItemElement) => item.checked)).toBe(true);
    await page.keyboard.press('Enter');
    await page.waitForChanges();
    expect(await page.$eval('#check', (item: HTMLUaiListItemElement) => item.checked)).toBe(false);
    expect(checked).toHaveReceivedEventTimes(2);
  });

  it('runs the click handler of a clickable row from the keyboard, as with the mouse', async () => {
    const page = await newE2EPage({
      html: `<uai-list-item id="row" clickable value="01" text="Abrir conversa" actions-buttons='["copy"]'></uai-list-item>`,
    });
    await page.evaluate(() => {
      (window as any).clicks = 0;
      document.getElementById('row').addEventListener('click', () => (window as any).clicks++);
    });
    const actions = await page.spyOnEvent('uaiClickActionButton');
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => {
      const active = document.activeElement?.shadowRoot?.activeElement as HTMLElement;
      return { host: document.activeElement?.id, role: active?.getAttribute('role') };
    });
    expect(focused).toEqual({ host: 'row', role: 'button' });
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');
    await page.waitForChanges();
    expect(await page.evaluate(() => (window as any).clicks)).toBe(2);
    expect(actions).toHaveReceivedEventTimes(0);
    // The action button is a sibling of the row button, reachable with Tab and not nested in it.
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.waitForChanges();
    expect(actions).toHaveReceivedEventTimes(1);
    // The mouse runs the same handler.
    await page.click('#row');
    await page.waitForChanges();
    expect(await page.evaluate(() => (window as any).clicks)).toBe(4);
  });

  it('draws the focus ring on the button layer of a clickable row', async () => {
    const page = await newE2EPage({ html: '<uai-list-item clickable text="Abrir"></uai-list-item>' });
    await page.keyboard.press('Tab');
    const ring = await page.$eval('uai-list-item >>> .list-item__hit', (element: HTMLElement) => {
      const style = getComputedStyle(element);
      return { style: style.outlineStyle, width: style.outlineWidth };
    });
    expect(ring).toEqual({ style: 'solid', width: '2px' });
  });

  it('lets the mouse through the button layer of a clickable row: chip tooltip, text title and slot content', async () => {
    const long = 'Etiqueta com mais de trinta caracteres';
    const page = await newE2EPage({
      html: `<uai-list-item id="row" clickable text="Abrir conversa" chips='["${long}"]'>
        <button id="inner" type="button">Ação</button>
      </uai-list-item>`,
    });
    await page.evaluate(() => {
      (window as any).inner = 0;
      (window as any).row = 0;
      document.getElementById('inner').addEventListener('click', () => (window as any).inner++);
      document.getElementById('row').addEventListener('click', () => (window as any).row++);
    });
    // The text under the pointer is the title element itself, so its native tooltip shows.
    const underText = await page.evaluate(() => {
      const root = document.getElementById('row').shadowRoot;
      const box = root.querySelector('.title-item').getBoundingClientRect();
      const target = (root as any).elementFromPoint(box.x + box.width / 2, box.y + box.height / 2) as HTMLElement;
      return target.closest('.title-item')?.getAttribute('title');
    });
    expect(underText).toBe('Abrir conversa');
    const chip = await page.evaluate(() => {
      const box = document.getElementById('row').shadowRoot.querySelector('.chip').getBoundingClientRect();
      return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    });
    await page.mouse.move(chip.x, chip.y);
    await page.waitForChanges();
    const tooltipVisible = await page.evaluate(() => {
      const tooltip = document.getElementById('row').shadowRoot.querySelector('uai-tooltip');
      return !!tooltip.shadowRoot.querySelector('.tooltip__tip--visible');
    });
    expect(tooltipVisible).toBe(true);
    await page.click('#inner');
    await page.waitForChanges();
    expect(await page.evaluate(() => ({ inner: (window as any).inner, row: (window as any).row }))).toEqual({ inner: 1, row: 1 });
  });

  it('shows hover with overlay/hover only on clickable rows', async () => {
    const page = await newE2EPage({
      html: `<uai-list-item id="plain" text="Texto"></uai-list-item>
        <uai-list-item id="clickable" clickable text="Abrir"></uai-list-item>`,
    });
    // Without transitions, so the computed color is the final one.
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.hover('#clickable');
    expect((await rowStyle(page, '#clickable', '::before')).background).toBe('rgba(0, 0, 0, 0.08)');
    await page.hover('#plain');
    expect((await rowStyle(page, '#plain', '::before')).background).toBe('rgba(0, 0, 0, 0)');
  });

  it('animates the state layer with duration/fast and not at all with reduced motion', async () => {
    const page = await newE2EPage({ html: '<uai-list-item clickable text="Abrir"></uai-list-item>' });
    expect((await rowStyle(page, 'uai-list-item', '::before')).transition).toBe('0.15s');
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    expect((await rowStyle(page, 'uai-list-item', '::before')).transition).toBe('0s');
  });

  it('bug 3: a real click on an action button emits the action events without toggling checked', async () => {
    const page = await newE2EPage({
      html: `<uai-list-item value="01" text="Relatório" actions-buttons='["copy"]'></uai-list-item>`,
    });
    const checked = await page.spyOnEvent('uaiChecked');
    const original = await page.spyOnEvent('uaiClickActionButtom');
    const corrected = await page.spyOnEvent('uaiClickActionButton');
    await page.click('uai-list-item >>> uai-button');
    await page.waitForChanges();
    expect(original).toHaveReceivedEventTimes(1);
    expect(corrected).toHaveReceivedEventTimes(1);
    expect(original.lastEvent.detail.icon).toBe('copy');
    expect(checked).toHaveReceivedEventTimes(0);
    expect(await page.$eval('uai-list-item', (item: HTMLUaiListItemElement) => item.checked)).toBe(false);
  });

  it('clicks on the inner control toggle the row once and keep the control change events inside', async () => {
    const page = await newE2EPage({ html: '<uai-list-item type-list="switch" value="01" text="Notificações"></uai-list-item>' });
    const checked = await page.spyOnEvent('uaiChecked');
    const inner = await page.spyOnEvent('uaiChange');
    await page.click('uai-list-item >>> .control');
    await page.waitForChanges();
    expect(checked).toHaveReceivedEventTimes(1);
    expect(inner).toHaveReceivedEventTimes(0);
    expect(await page.$eval('uai-list-item >>> uai-switch', (control: HTMLUaiSwitchElement) => control.checked)).toBe(true);
  });

  describe('one-line text (SOLFAC-126)', () => {
    const long = 'Bom dia, preciso de ajuda com o meu pedido que ainda não chegou e já passou do prazo de entrega';

    it.each(['tall', 'standard', 'short'])('cuts long text and secondary text with an ellipsis on one line in %s', async (size) => {
      const page = await newE2EPage({
        html: `<div style="width: 240px"><uai-list-item size="${size}" text="${long}" secondary-text="${long}"></uai-list-item></div>`,
      });
      for (const part of ['text', 'secondary-text']) {
        const box = await page.$eval(`uai-list-item >>> [part="${part}"] >>> .typo`, (element: HTMLElement) => {
          const style = getComputedStyle(element);
          return {
            overflow: style.textOverflow,
            whiteSpace: style.whiteSpace,
            truncated: element.scrollWidth > element.clientWidth,
            lines: Math.round(element.getBoundingClientRect().height / parseFloat(style.lineHeight)),
            fitsRow: element.getBoundingClientRect().right <= 240,
          };
        });
        expect(box).toEqual({ overflow: 'ellipsis', whiteSpace: 'nowrap', truncated: true, lines: 1, fitsRow: true });
      }
    });

    it('uses body/base medium for the short title', async () => {
      const page = await newE2EPage({
        html: `<uai-list-item size="short" text="Curto"></uai-list-item><uai-list-item id="standard" text="Padrão"></uai-list-item>`,
      });
      const font = (selector: string) =>
        page.$eval(`${selector} >>> [part="text"] >>> .typo`, (element: HTMLElement) => {
          const style = getComputedStyle(element);
          return { size: style.fontSize, weight: style.fontWeight };
        });
      expect(await font('uai-list-item[size="short"]')).toEqual({ size: '14px', weight: '500' });
      expect(await font('#standard')).toEqual({ size: '16px', weight: '400' });
    });

    it('does not add the gap of an empty default slot before the text', async () => {
      const page = await newE2EPage({
        html: `<uai-list-item text="Contato"></uai-list-item>`,
      });
      const offset = await page.$eval('uai-list-item', (host: HTMLElement) => {
        const row = host.shadowRoot.querySelector('.list-item') as HTMLElement;
        const text = host.shadowRoot.querySelector('.content-item') as HTMLElement;
        return text.getBoundingClientRect().left - row.getBoundingClientRect().left;
      });
      // Only the standard row padding (spacing/md), without the 8 px gap of the empty slot.
      expect(offset).toBe(16);
    });
  });
});
