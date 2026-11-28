import { E2EPage, newE2EPage } from '@stencil/core/testing';

const item = (id: string, attrs = '', content = '<p>Content</p>', headerAttrs = '', headerContent = '') =>
  `<uai-accordion id="${id}" ${attrs}>
    <uai-accordion-header accordion-title="Title ${id}" ${headerAttrs}>${headerContent}</uai-accordion-header>
    <uai-accordion-body>${content}</uai-accordion-body>
  </uai-accordion>`;

const themed = (html: string, theme = 'light') => `<uai-theme-provider theme="${theme}">${html}</uai-theme-provider>`;

const actions = (id: string) =>
  `<span id="${id}-summary">resumo</span>
   <uai-button id="${id}-copy" slot="actions" variant="text" size="short" icon-left="copy">Copiar JSON</uai-button>
   <uai-button id="${id}-more" slot="actions" variant="text" size="short" icon-left="more-options-vertical" aria-label="Mais opções de ${id}"></uai-button>`;

const expanded = (page: E2EPage, id: string) =>
  page.$eval(`#${id} > uai-accordion-header >>> .header__toggle`, (toggle: HTMLElement) => toggle.getAttribute('aria-expanded'));

const bodyHeight = (page: E2EPage, id: string) =>
  page.$eval(`#${id} > uai-accordion-body`, (body: HTMLElement) => body.getBoundingClientRect().height);

// The focused element, looking through shadow roots: "<host tag> <element id or class>".
const focused = (page: E2EPage) =>
  page.evaluate(() => {
    let element = document.activeElement;
    while (element?.shadowRoot?.activeElement) element = element.shadowRoot.activeElement;
    if (!element) return null;
    const root = element.getRootNode();
    const host = root instanceof ShadowRoot ? (root.host as HTMLElement) : null;
    const name = element.id || element.getAttribute('class') || element.tagName.toLowerCase();
    return host ? `${host.tagName.toLowerCase()} ${name}` : name;
  });

// Waits past duration/moderate so the height transition has ended.
const afterTransition = (page: E2EPage) => new Promise((resolve) => setTimeout(resolve, 300)).then(() => page.waitForChanges());

const runAxe = async (page: E2EPage) => {
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  return page.evaluate(async () => {
    const result = await (window as any).axe.run(document, {
      runOnly: {
        type: 'rule',
        values: ['nested-interactive', 'aria-allowed-attr', 'button-name', 'aria-valid-attr-value', 'color-contrast'],
      },
    });
    return result.violations.map(
      (violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`,
    );
  });
};

describe('uai-accordion e2e', () => {
  it('(10) Tab focuses the toggle, not the arrow; Enter and Space toggle and emit uaiToggle', async () => {
    const page = await newE2EPage({ html: `<button id="before">before</button>${item('a')}<button id="after">after</button>` });
    const toggle = await page.spyOnEvent('uaiToggle');
    await page.focus('#before');
    await page.keyboard.press('Tab');
    expect(await focused(page)).toBe('uai-accordion-header header__toggle');

    await page.keyboard.press('Enter');
    await page.waitForChanges();
    expect(await expanded(page, 'a')).toBe('true');
    await page.keyboard.press('Space');
    await page.waitForChanges();
    expect(await expanded(page, 'a')).toBe('false');
    expect(toggle).toHaveReceivedEventTimes(2);
    expect(toggle.events.map((event) => event.detail)).toEqual([{ value: true }, { value: false }]);

    // The arrow is not a tab stop and the closed content is not reachable.
    await page.keyboard.press('Tab');
    expect(await focused(page)).toBe('after');
  });

  it('(1) a click on the header toggles and emits uaiToggle', async () => {
    const page = await newE2EPage({ html: item('a') });
    const toggle = await page.spyOnEvent('uaiToggle');
    await page.click('#a > uai-accordion-header');
    await page.waitForChanges();
    expect(await expanded(page, 'a')).toBe('true');
    expect(toggle).toHaveReceivedEventDetail({ value: true });
  });

  it('links the toggle to the body (aria-controls by element reflection) and labels the region', async () => {
    const page = await newE2EPage({ html: item('a') });
    const link = await page.$eval('#a', (accordion: HTMLElement) => {
      const header = accordion.querySelector('uai-accordion-header');
      const body = accordion.querySelector('uai-accordion-body');
      const toggle = header.shadowRoot.querySelector('.header__toggle') as any;
      return {
        controls: (toggle.ariaControlsElements || []).map((element: HTMLElement) => element === body),
        labelledBy: body.getAttribute('aria-labelledby') === header.id,
        role: body.getAttribute('role'),
      };
    });
    expect(link).toEqual({ controls: [true], labelledBy: true, role: 'region' });
  });

  it('(4) the body height follows the content, also when it changes while open', async () => {
    const page = await newE2EPage({ html: item('a') });
    expect(await bodyHeight(page, 'a')).toBeLessThanOrEqual(1);
    await page.$eval('#a', (accordion: any) => accordion.open());
    await afterTransition(page);
    const first = await bodyHeight(page, 'a');
    expect(first).toBeGreaterThan(30);

    await page.$eval('#a > uai-accordion-body', (body: HTMLElement) => {
      const extra = document.createElement('div');
      extra.style.height = '200px';
      body.appendChild(extra);
    });
    await page.waitForChanges();
    expect(await bodyHeight(page, 'a')).toBeGreaterThanOrEqual(first + 200);
  });

  it('(4) closed content is hidden from focus once the item closes', async () => {
    const page = await newE2EPage({ html: item('a', '', '<a id="link" href="#x">link</a>') });
    const visibility = () => page.$eval('#link', (link: HTMLElement) => getComputedStyle(link).visibility);
    expect(await visibility()).toBe('hidden');
    await page.$eval('#a', (accordion: any) => accordion.open());
    await afterTransition(page);
    expect(await visibility()).toBe('visible');
  });

  it('animates the height with duration/moderate and the arrow with duration/fast', async () => {
    const page = await newE2EPage({ html: item('a') });
    const read = (selector: string) =>
      page.$eval(selector, (element: HTMLElement) => getComputedStyle(element).transitionDuration.split(',')[0].trim());
    expect(await read('#a > uai-accordion-body >>> .body')).toBe('0.2s');
    expect(await read('#a > uai-accordion-header >>> .header__arrow')).toBe('0.15s');
  });

  it('(A) prefers-reduced-motion: no height transition and no animated arrow', async () => {
    const page = await newE2EPage();
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.setContent(item('a'));
    await page.waitForChanges();
    const read = (selector: string) => page.$eval(selector, (element: HTMLElement) => getComputedStyle(element).transitionDuration);
    expect(await read('#a > uai-accordion-body >>> .body')).toBe('0s');
    expect(await read('#a > uai-accordion-header >>> .header__arrow')).toBe('0s');

    await page.$eval('#a', (accordion: any) => accordion.open());
    await page.waitForChanges();
    expect(await bodyHeight(page, 'a')).toBeGreaterThan(30);
    const transform = await page.$eval(
      '#a > uai-accordion-header >>> .header__arrow',
      (element: HTMLElement) => getComputedStyle(element).transform,
    );
    expect(transform).not.toBe('none');
  });

  it('(3) a single group emits close for the item it closes, never uaiAccordionCloseAll', async () => {
    const page = await newE2EPage({ html: `<uai-accordion-group>${item('a')}${item('b')}</uai-accordion-group>` });
    const closeAll = await page.spyOnEvent('uaiAccordionCloseAll');
    const close = await page.spyOnEvent('uaiAccordionClose');
    await page.click('#a > uai-accordion-header');
    await page.waitForChanges();
    await page.click('#b > uai-accordion-header');
    await page.waitForChanges();
    expect(await expanded(page, 'a')).toBe('false');
    expect(await expanded(page, 'b')).toBe('true');
    expect(close).toHaveReceivedEventTimes(1);
    expect(closeAll).not.toHaveReceivedEvent();
  });

  it('(8) nested accordions, as in the inspector "Bruto" tab: each level toggles on its own', async () => {
    const parts =
      item('trace', 'divisor="false" start-open', '<p>trace</p>', 'size="short"') +
      item('rec', 'divisor="false" start-open', '<p>rec</p>', 'size="short"');
    const page = await newE2EPage({
      html: `<uai-accordion-group collapse="multiple" divisor="false">${item('turn', '', parts, 'size="short"')}${item('turn2', '', '<p>x</p>', 'size="short"')}</uai-accordion-group>`,
    });
    const toggle = await page.spyOnEvent('uaiToggle');
    await page.click('#turn > uai-accordion-header');
    await afterTransition(page);
    expect(await expanded(page, 'turn')).toBe('true');
    expect(await expanded(page, 'trace')).toBe('true');
    expect(await expanded(page, 'rec')).toBe('true');

    await page.click('#trace > uai-accordion-header');
    await afterTransition(page);
    expect(await expanded(page, 'trace')).toBe('false');
    expect(await expanded(page, 'rec')).toBe('true');
    expect(await expanded(page, 'turn')).toBe('true');
    expect(toggle).toHaveReceivedEventTimes(2);

    await page.$eval('uai-accordion-group', (group: any) => group.closeAll());
    await page.waitForChanges();
    // closeAll reaches only the group's own items: the nested ones keep their state.
    expect(await expanded(page, 'turn')).toBe('false');
    expect(await expanded(page, 'rec')).toBe('true');
  });

  describe('size', () => {
    const box = (page: E2EPage, id: string) =>
      page.$eval(`#${id}`, (accordion: HTMLElement) => {
        const header = accordion.querySelector('uai-accordion-header');
        const row = header.shadowRoot.querySelector('.header') as HTMLElement;
        const style = getComputedStyle(row);
        const title = getComputedStyle(header.shadowRoot.querySelector('.header__title'));
        const content = getComputedStyle(accordion.querySelector('uai-accordion-body').shadowRoot.querySelector('.body__content'));
        const width = (selector: string) => (header.shadowRoot.querySelector(selector) as HTMLElement).getBoundingClientRect().width;
        return {
          height: header.getBoundingClientRect().height,
          padding: [style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft].join(' '),
          gap: style.columnGap,
          title: `${title.fontSize}/${title.lineHeight} ${title.fontWeight}`,
          icon: width('.header__leading'),
          arrowArea: width('.header__arrow'),
          arrowIcon: width('.header__arrow uai-icon'),
          body: [content.paddingTop, content.paddingRight, content.paddingBottom, content.paddingLeft].join(' '),
        };
      });

    it('without size, keeps the standard measures', async () => {
      const page = await newE2EPage({ html: themed(item('a', '', '<p>x</p>', 'icon="info"')) });
      expect(await box(page, 'a')).toEqual({
        height: 64,
        padding: '16px 16px 16px 24px',
        gap: '16px',
        title: '16px/24px 600',
        icon: 24,
        arrowArea: 32,
        arrowIcon: 24,
        body: '8px 24px 24px 24px',
      });
    });

    it('size="short" applies the compact measures', async () => {
      const page = await newE2EPage({ html: themed(item('a', '', '<p>x</p>', 'icon="info" size="short"')) });
      expect(await box(page, 'a')).toEqual({
        height: 40,
        padding: '4px 8px 4px 12px',
        gap: '8px',
        title: '14px/20px 600',
        icon: 20,
        arrowArea: 32,
        arrowIcon: 20,
        body: '4px 12px 12px 12px',
      });
    });

    it('a short header with actions stays 40 pixels tall', async () => {
      const page = await newE2EPage({ html: themed(item('a', '', '<p>x</p>', 'size="short"', actions('a'))) });
      const height = await page.$eval('#a > uai-accordion-header', (header: HTMLElement) => header.getBoundingClientRect().height);
      expect(height).toBe(40);
    });
  });

  describe('actions slot', () => {
    it('click, Enter and Space on an action do not toggle nor emit events', async () => {
      const page = await newE2EPage({ html: themed(item('a', '', '<p>x</p>', '', actions('a'))) });
      const spies = await Promise.all(['uaiToggle', 'uaiAccordionOpen', 'uaiAccordionClose'].map((name) => page.spyOnEvent(name)));
      const clicks = await page.spyOnEvent('uaiClick');
      await page.click('#a-copy');
      await page.waitForChanges();
      await page.focus('#a-copy');
      await page.keyboard.press('Enter');
      await page.keyboard.press('Space');
      await page.waitForChanges();
      expect(await expanded(page, 'a')).toBe('false');
      spies.forEach((spy) => expect(spy).not.toHaveReceivedEvent());
      expect(clicks.length).toBeGreaterThanOrEqual(1);
    });

    it('click on the title, the summary, the arrow and the header padding toggles', async () => {
      const page = await newE2EPage({ html: themed(item('a', '', '<p>x</p>', '', actions('a'))) });
      const toggle = await page.spyOnEvent('uaiToggle');
      const clickIn = async (selector: string, x?: number) => {
        const box = await page.$eval(selector, (element: HTMLElement) => element.getBoundingClientRect().toJSON());
        await page.mouse.click(x ?? box.x + box.width / 2, box.y + box.height / 2);
        await page.waitForChanges();
      };
      await clickIn('#a > uai-accordion-header >>> .header__title');
      await clickIn('#a-summary');
      await clickIn('#a > uai-accordion-header >>> .header__arrow');
      const row = await page.$eval('#a > uai-accordion-header >>> .header', (element: HTMLElement) => element.getBoundingClientRect().x);
      await clickIn('#a > uai-accordion-header >>> .header', row + 4);
      expect(toggle.events.map((event) => event.detail)).toEqual([
        { value: true },
        { value: false },
        { value: true },
        { value: false },
      ]);
    });

    it('Tab goes header, actions, next item; the ring covers the header only while the toggle has focus', async () => {
      const page = await newE2EPage({
        html: themed(`<button id="before">before</button>${item('a', '', '<p>x</p>', '', actions('a'))}${item('b')}`),
      });
      const ring = () => page.$eval('#a > uai-accordion-header >>> .header', (row: HTMLElement) => getComputedStyle(row).boxShadow);
      await page.focus('#before');
      await page.keyboard.press('Tab');
      expect(await focused(page)).toBe('uai-accordion-header header__toggle');
      expect(await ring()).toContain('inset');
      await page.keyboard.press('Tab');
      const activeId = () => page.evaluate(() => document.activeElement.id);
      expect(await activeId()).toBe('a-copy');
      expect(await ring()).toBe('none');
      await page.keyboard.press('Tab');
      expect(await activeId()).toBe('a-more');
      await page.keyboard.press('Tab');
      expect(await focused(page)).toBe('uai-accordion-header header__toggle');
      const owner = await page.evaluate(() => document.activeElement.closest('uai-accordion').id);
      expect(owner).toBe('b');
    });

    it('takes no space when empty', async () => {
      const page = await newE2EPage({ html: item('a') });
      const display = await page.$eval(
        '#a > uai-accordion-header >>> .header__actions',
        (element: HTMLElement) => getComputedStyle(element).display,
      );
      expect(display).toBe('none');
    });

    it('a long title truncates with ellipsis before pushing the actions and the arrow', async () => {
      const long = 'Um título muito longo que não cabe na largura do cabeçalho do accordion de jeito nenhum';
      const page = await newE2EPage({
        html: themed(`<div style="width: 360px">
          <uai-accordion id="a"><uai-accordion-header accordion-title="${long}" size="short">${actions('a')}</uai-accordion-header><uai-accordion-body></uai-accordion-body></uai-accordion>
        </div>`),
      });
      const layout = await page.$eval('#a > uai-accordion-header', (header: HTMLElement) => {
        const shadow = header.shadowRoot;
        const title = shadow.querySelector('.header__title') as HTMLElement;
        const row = shadow.querySelector('.header').getBoundingClientRect();
        const arrow = shadow.querySelector('.header__arrow').getBoundingClientRect();
        const copy = document.querySelector('#a-copy').getBoundingClientRect();
        return {
          ellipsis: getComputedStyle(title).textOverflow,
          truncated: title.scrollWidth > title.clientWidth,
          arrowInside: arrow.right <= row.right + 0.5 && arrow.width === 32,
          copyVisible: copy.width > 0 && copy.right <= arrow.left,
        };
      });
      expect(layout).toEqual({ ellipsis: 'ellipsis', truncated: true, arrowInside: true, copyVisible: true });
    });
  });

  describe('axe', () => {
    for (const theme of ['light', 'dark']) {
      for (const size of ['standard', 'short']) {
        it(`has no violations: ${theme}, ${size}, with and without actions`, async () => {
          const html = `<div style="background: var(--uai-surface-paper); color: var(--uai-content-primary)">
            ${item('a', 'start-open', '<p>Conteúdo</p>', `size="${size}" icon="info"`, actions('a'))}
            ${item('b', '', '<p>Conteúdo</p>', `size="${size}"`)}
          </div>`;
          const page = await newE2EPage({ html: themed(html, theme) });
          await afterTransition(page);
          expect(await runAxe(page)).toEqual([]);
        });
      }
    }
  });
});
