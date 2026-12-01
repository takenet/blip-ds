import { newSpecPage, SpecPage } from '@stencil/core/testing';
import { UaiAccordion } from '../uai-accordion';
import { UaiAccordionGroup } from '../../uai-accordion-group/uai-accordion-group';
import { UaiAccordionHeader } from '../../uai-accordion-header/uai-accordion-header';
import { UaiAccordionBody } from '../../uai-accordion-body/uai-accordion-body';

const components = [UaiAccordion, UaiAccordionGroup, UaiAccordionHeader, UaiAccordionBody];

const item = (id: string, attrs = '', content = 'Content') =>
  `<uai-accordion id="${id}" ${attrs}>
    <uai-accordion-header accordion-title="Title ${id}"></uai-accordion-header>
    <uai-accordion-body>${content}</uai-accordion-body>
  </uai-accordion>`;

const render = (html: string) => newSpecPage({ components, html });

const el = (page: SpecPage, selector: string) => page.body.querySelector(selector) as any;
const header = (page: SpecPage, id: string) => el(page, `#${id} > uai-accordion-header`);
const body = (page: SpecPage, id: string) => el(page, `#${id} > uai-accordion-body`);
const toggleOf = (headerEl: HTMLElement) => headerEl.shadowRoot.querySelector('.header__toggle') as HTMLElement;
const isOpen = (page: SpecPage, id: string) => toggleOf(header(page, id)).getAttribute('aria-expanded') === 'true';

const record = (page: SpecPage, target: EventTarget, name: string) => {
  const calls: any[] = [];
  target.addEventListener(name, (event: CustomEvent) => calls.push(event.detail));
  return calls;
};

// Header actions go through the accordion's async methods, so let the method call and the render both settle.
const settle = async (page: SpecPage) => {
  await page.waitForChanges();
  await page.waitForChanges();
};

const key = (target: HTMLElement, type: 'keydown' | 'keyup', value: string) =>
  target.dispatchEvent(new KeyboardEvent(type, { key: value, bubbles: true, cancelable: true }));

describe('uai-accordion family', () => {
  describe('API parity with bds-accordion', () => {
    it('keeps the defaults: group single with divisor, item closed with divisor', async () => {
      const page = await render(`<uai-accordion-group>${item('a')}</uai-accordion-group>`);
      const group = el(page, 'uai-accordion-group');
      expect(group.collapse).toBe('single');
      expect(group.divisor).toBe(true);
      expect(el(page, '#a').startOpen).toBe(false);
      expect(el(page, '#a').divisor).toBe(true);
      expect(header(page, 'a').iconColor).toBe('inherit');
      expect(isOpen(page, 'a')).toBe(false);
    });

    it('open() and close() change the state and emit open/close, without uaiToggle', async () => {
      const page = await render(item('a'));
      const accordion = el(page, '#a');
      const toggles = record(page, accordion, 'uaiToggle');
      const opens = record(page, accordion, 'uaiAccordionOpen');
      const closes = record(page, accordion, 'uaiAccordionClose');
      await accordion.open();
      await page.waitForChanges();
      expect(isOpen(page, 'a')).toBe(true);
      await accordion.close();
      await page.waitForChanges();
      expect(isOpen(page, 'a')).toBe(false);
      expect(opens).toHaveLength(1);
      expect(closes).toHaveLength(1);
      expect(toggles).toHaveLength(0);
    });

    it('toggle() inverts the state and emits uaiToggle with the new value', async () => {
      const page = await render(item('a'));
      const toggles = record(page, el(page, '#a'), 'uaiToggle');
      await el(page, '#a').toggle();
      await el(page, '#a').toggle();
      expect(toggles).toEqual([{ value: true }, { value: false }]);
    });

    it('keeps notStart() and reciveNumber() (bug 9: kept for parity, marked deprecated)', async () => {
      const page = await render(`<uai-accordion-group>${item('a', 'start-open')}${item('b')}</uai-accordion-group>`);
      await el(page, '#a').notStart();
      expect(el(page, '#a').startOpen).toBe(false);
      expect(isOpen(page, 'a')).toBe(true);
      await expect(el(page, '#b').reciveNumber(7)).resolves.toBeUndefined();
    });

    it('renders the header leading avatar with priority over the icon, the title and the slot', async () => {
      const page = await render(`<uai-accordion><uai-accordion-header accordion-title="T" icon="info" avatar-name="Ana" data-test="h">
        <span>extra</span></uai-accordion-header><uai-accordion-body data-test="b">x</uai-accordion-body></uai-accordion>`);
      const shadow = el(page, 'uai-accordion-header').shadowRoot;
      expect(shadow.querySelector('uai-avatar').getAttribute('size')).toBe('extra-small');
      expect(shadow.querySelector('.header__leading').tagName.toLowerCase()).toBe('uai-avatar');
      expect(shadow.querySelector('.header__title').textContent).toBe('T');
      expect(shadow.querySelector('.header').getAttribute('data-test')).toBe('h');
      expect(el(page, 'uai-accordion-body').shadowRoot.querySelector('.body__content').getAttribute('data-test')).toBe('b');
    });

    it('passes UAI icon colors to uai-icon and other colors as CSS', async () => {
      const page = await render(`<uai-accordion><uai-accordion-header icon="info" icon-color="content-secondary"></uai-accordion-header></uai-accordion>
        <uai-accordion><uai-accordion-header id="css" icon="info" icon-color="red"></uai-accordion-header></uai-accordion>`);
      const icons = page.body.querySelector('uai-accordion-header').shadowRoot.querySelectorAll('uai-icon');
      expect(Array.from(icons).map((icon: any) => icon.getAttribute('color'))).toEqual(['content-secondary', 'content-secondary']);
      const css = el(page, '#css').shadowRoot.querySelector('.header__arrow uai-icon') as HTMLElement;
      expect(css.style.color).toBe('red');
    });
  });

  describe('bug fixes', () => {
    it('(1) emits uaiToggle on click, Enter and Space', async () => {
      const page = await render(item('a'));
      const toggles = record(page, el(page, '#a'), 'uaiToggle');
      const target = toggleOf(header(page, 'a'));
      target.click();
      await settle(page);
      key(target, 'keydown', 'Enter');
      await settle(page);
      key(target, 'keydown', ' ');
      key(target, 'keyup', ' ');
      await settle(page);
      expect(toggles).toEqual([{ value: true }, { value: false }, { value: true }]);
      expect(isOpen(page, 'a')).toBe(true);
    });

    it('(1) ignores keys typed in slotted summary content', async () => {
      const page = await render(`<uai-accordion id="a"><uai-accordion-header><input /></uai-accordion-header><uai-accordion-body></uai-accordion-body></uai-accordion>`);
      key(el(page, 'input'), 'keydown', 'Enter');
      key(el(page, 'input'), 'keyup', ' ');
      await settle(page);
      expect(isOpen(page, 'a')).toBe(false);
    });

    it('(2) openAll in single opens every item', async () => {
      const page = await render(`<uai-accordion-group>${item('a')}${item('b')}${item('c')}</uai-accordion-group>`);
      const opened = record(page, el(page, 'uai-accordion-group'), 'uaiAccordionOpenAll');
      await el(page, 'uai-accordion-group').openAll();
      await page.waitForChanges();
      expect(['a', 'b', 'c'].map((id) => isOpen(page, id))).toEqual([true, true, true]);
      expect(opened).toHaveLength(1);
    });

    it('(2) openAll and closeAll keep the bds actNumber rule: skipped in single, ignored in multiple', async () => {
      const page = await render(`<uai-accordion-group>${item('a')}${item('b')}</uai-accordion-group>`);
      const group = el(page, 'uai-accordion-group');
      await group.openAll(1);
      await page.waitForChanges();
      expect([isOpen(page, 'a'), isOpen(page, 'b')]).toEqual([true, false]);
      await group.openAll();
      await group.closeAll(0);
      await page.waitForChanges();
      expect([isOpen(page, 'a'), isOpen(page, 'b')]).toEqual([true, false]);
      group.collapse = 'multiple';
      await page.waitForChanges();
      await group.closeAll(0);
      await page.waitForChanges();
      expect([isOpen(page, 'a'), isOpen(page, 'b')]).toEqual([false, false]);
    });

    it('(3) emits uaiAccordionCloseAll only for closeAll(), not when single closes the others', async () => {
      const page = await render(`<uai-accordion-group>${item('a')}${item('b')}</uai-accordion-group>`);
      const group = el(page, 'uai-accordion-group');
      const closeAll = record(page, group, 'uaiAccordionCloseAll');
      const closes = record(page, el(page, '#a'), 'uaiAccordionClose');
      await el(page, '#a').open();
      await el(page, '#b').open();
      await page.waitForChanges();
      expect([isOpen(page, 'a'), isOpen(page, 'b')]).toEqual([false, true]);
      expect(closes).toHaveLength(1);
      expect(closeAll).toHaveLength(0);
      await group.closeAll();
      await page.waitForChanges();
      expect(closeAll).toHaveLength(1);
      expect(isOpen(page, 'b')).toBe(false);
    });

    it('(4) the body height is never fixed in pixels', async () => {
      const page = await render(item('a'));
      await el(page, '#a').open();
      await page.waitForChanges();
      const wrapper = body(page, 'a').shadowRoot.querySelector('.body') as HTMLElement;
      expect(wrapper.getAttribute('style')).toBeNull();
      expect(body(page, 'a').classList.contains('uai-accordion-body--open')).toBe(true);
    });

    it('(5) header and body methods drive the accordion, so the state never splits', async () => {
      const page = await render(item('a'));
      const toggles = record(page, el(page, '#a'), 'uaiToggle');
      await header(page, 'a').open();
      await page.waitForChanges();
      expect(isOpen(page, 'a')).toBe(true);
      expect(body(page, 'a').classList.contains('uai-accordion-body--open')).toBe(true);
      await body(page, 'a').close();
      await page.waitForChanges();
      expect(isOpen(page, 'a')).toBe(false);
      await body(page, 'a').toggle();
      await page.waitForChanges();
      expect(isOpen(page, 'a')).toBe(true);
      expect(header(page, 'a').classList.contains('uai-accordion-header--open')).toBe(true);
      expect(toggles).toEqual([{ value: true }]);
    });

    it('(6) startOpen opens on load; in single only the first one stays open', async () => {
      const page = await render(
        `<uai-accordion-group>${item('a')}${item('b', 'start-open')}${item('c', 'start-open')}</uai-accordion-group>`,
      );
      expect(['a', 'b', 'c'].map((id) => isOpen(page, id))).toEqual([false, true, false]);
    });

    it('(6) startOpen opens every flagged item in multiple', async () => {
      const page = await render(
        `<uai-accordion-group collapse="multiple">${item('a', 'start-open')}${item('b', 'start-open')}</uai-accordion-group>`,
      );
      expect([isOpen(page, 'a'), isOpen(page, 'b')]).toEqual([true, true]);
    });

    it('(7) the group divisor is the default; an explicit item divisor wins', async () => {
      const page = await render(
        `<uai-accordion-group divisor="false">${item('a')}${item('b', 'divisor="true"')}</uai-accordion-group>`,
      );
      const hasLine = (id: string) => body(page, id).classList.contains('uai-accordion-body--divisor');
      expect([hasLine('a'), hasLine('b')]).toEqual([false, true]);
      el(page, 'uai-accordion-group').divisor = true;
      await page.waitForChanges();
      expect([hasLine('a'), hasLine('b')]).toEqual([true, true]);
      el(page, '#b').divisor = false;
      await page.waitForChanges();
      expect([hasLine('a'), hasLine('b')]).toEqual([true, false]);
    });

    it('(7) an item outside a group uses its own divisor', async () => {
      const page = await render(item('a', 'divisor="false"'));
      expect(body(page, 'a').classList.contains('uai-accordion-body--divisor')).toBe(false);
    });

    it('(8) nested accordions do not join the outer group nor take the outer header and body', async () => {
      const page = await render(`<uai-accordion-group>
        <uai-accordion id="outer">
          <uai-accordion-header accordion-title="Outer"></uai-accordion-header>
          <uai-accordion-body>${item('inner')}</uai-accordion-body>
        </uai-accordion>
        ${item('second')}
      </uai-accordion-group>`);
      await el(page, '#inner').open();
      await el(page, '#outer').open();
      await page.waitForChanges();
      // The inner item does not count in the group: opening outer keeps inner open.
      expect(isOpen(page, 'inner')).toBe(true);
      expect(isOpen(page, 'outer')).toBe(true);
      await el(page, '#second').open();
      await page.waitForChanges();
      expect(isOpen(page, 'outer')).toBe(false);
      expect(isOpen(page, 'inner')).toBe(true);
      // Clicking the inner header toggles only the inner item.
      toggleOf(header(page, 'inner')).click();
      await settle(page);
      expect(isOpen(page, 'inner')).toBe(false);
      expect(isOpen(page, 'second')).toBe(true);
    });

    it('(8) items wrapped in an element still belong to the group', async () => {
      const page = await render(`<uai-accordion-group><div>${item('a')}</div><div>${item('b')}</div></uai-accordion-group>`);
      await el(page, '#a').open();
      await el(page, '#b').open();
      await page.waitForChanges();
      expect([isOpen(page, 'a'), isOpen(page, 'b')]).toEqual([false, true]);
    });
  });

  describe('accessibility (10)', () => {
    it('makes the header the focusable button and the body a labelled region', async () => {
      const page = await render(item('a'));
      const h = header(page, 'a');
      const b = body(page, 'a');
      const toggle = toggleOf(h);
      expect(h.hasAttribute('role')).toBe(false);
      expect(h.hasAttribute('tabindex')).toBe(false);
      expect(toggle.getAttribute('role')).toBe('button');
      expect(toggle.getAttribute('tabindex')).toBe('0');
      expect(toggle.getAttribute('aria-expanded')).toBe('false');
      expect(b.getAttribute('role')).toBe('region');
      expect(h.id).toBeTruthy();
      expect(b.id).toBeTruthy();
      expect(h.controls).toBe(b.id);
      expect(b.getAttribute('aria-labelledby')).toBe(h.id);
      const arrow = h.shadowRoot.querySelector('.header__arrow');
      expect(arrow.getAttribute('aria-hidden')).toBe('true');
      expect(arrow.hasAttribute('tabindex')).toBe(false);
    });

    it('keeps ids the consumer already set', async () => {
      const page = await render(`<uai-accordion id="a"><uai-accordion-header id="h"></uai-accordion-header><uai-accordion-body id="b"></uai-accordion-body></uai-accordion>`);
      expect(el(page, '#h').controls).toBe('b');
      expect(el(page, '#b').getAttribute('aria-labelledby')).toBe('h');
    });

    it('updates aria-expanded on open', async () => {
      const page = await render(item('a'));
      await el(page, '#a').open();
      await page.waitForChanges();
      expect(toggleOf(header(page, 'a')).getAttribute('aria-expanded')).toBe('true');
    });
  });
  describe('size (SOLFAC-120)', () => {
    it('defaults to standard, reflected; the body follows it', async () => {
      const page = await render(item('a'));
      expect(header(page, 'a').size).toBe('standard');
      expect(header(page, 'a').getAttribute('size')).toBe('standard');
      expect(header(page, 'a').classList.contains('uai-accordion-header--standard')).toBe(true);
      expect(body(page, 'a').classList.contains('uai-accordion-body--short')).toBe(false);
      expect(body(page, 'a').hasAttribute('size')).toBe(false);
    });

    it('short makes the header compact, with a 20 pixel icon and arrow and a micro avatar; the body follows it', async () => {
      const page = await render(`<uai-accordion id="a"><uai-accordion-header size="short" icon="info" accordion-title="T"></uai-accordion-header><uai-accordion-body></uai-accordion-body></uai-accordion>
        <uai-accordion id="b"><uai-accordion-header size="short" avatar-name="Ana"></uai-accordion-header><uai-accordion-body></uai-accordion-body></uai-accordion>`);
      const shadow = header(page, 'a').shadowRoot;
      expect(header(page, 'a').classList.contains('uai-accordion-header--short')).toBe(true);
      expect(Array.from(shadow.querySelectorAll('uai-icon')).map((icon: any) => icon.getAttribute('size'))).toEqual(['small', 'small']);
      expect(header(page, 'b').shadowRoot.querySelector('uai-avatar').getAttribute('size')).toBe('micro');
      expect(body(page, 'a').classList.contains('uai-accordion-body--short')).toBe(true);
    });

    it('a size change on the header reaches the body', async () => {
      const page = await render(item('a'));
      header(page, 'a').size = 'short';
      await settle(page);
      expect(body(page, 'a').classList.contains('uai-accordion-body--short')).toBe(true);
    });

    it('an unknown size falls back to standard with a warning', async () => {
      const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
      const page = await render(`<uai-accordion id="a"><uai-accordion-header size="tall"></uai-accordion-header><uai-accordion-body></uai-accordion-body></uai-accordion>`);
      expect(header(page, 'a').classList.contains('uai-accordion-header--standard')).toBe(true);
      expect(body(page, 'a').classList.contains('uai-accordion-body--short')).toBe(false);
      expect(warn.mock.calls.some((call) => String(call[0]).includes('size'))).toBe(true);
      warn.mockRestore();
    });
  });

  describe('actions slot (SOLFAC-120)', () => {
    const withActions = `<uai-accordion id="a">
      <uai-accordion-header accordion-title="Trace"><span id="summary">resumo</span>
        <button id="copy" slot="actions" aria-label="Copiar JSON de Trace">Copiar</button>
      </uai-accordion-header>
      <uai-accordion-body>x</uai-accordion-body>
    </uai-accordion>`;

    it('renders after the summary and before the arrow, outside the role="button" element', async () => {
      const page = await render(withActions);
      const row = header(page, 'a').shadowRoot.querySelector('.header');
      const children = Array.from(row.children).map((child: Element) => child.className.split(' ')[0]);
      expect(children).toEqual(['header__toggle', 'header__actions', 'header__arrow']);
      const toggle = toggleOf(header(page, 'a'));
      expect(toggle.querySelector('slot[name="actions"]')).toBeNull();
      expect(row.querySelector('.header__actions slot[name="actions"]')).not.toBeNull();
      expect(row.querySelector('.header__actions').classList.contains('header__actions--empty')).toBe(false);
    });

    it('takes no space when empty', async () => {
      const page = await render(item('a'));
      const actions = header(page, 'a').shadowRoot.querySelector('.header__actions');
      expect(actions.classList.contains('header__actions--empty')).toBe(true);
    });

    it('click, Enter and Space on an action do not toggle nor emit events', async () => {
      const page = await render(withActions);
      const accordion = el(page, '#a');
      const events = [
        ...['uaiToggle', 'uaiAccordionOpen', 'uaiAccordionClose'].map((name) => record(page, accordion, name)),
      ];
      const action = el(page, '#copy') as HTMLElement;
      action.click();
      key(action, 'keydown', 'Enter');
      key(action, 'keydown', ' ');
      key(action, 'keyup', ' ');
      await settle(page);
      expect(isOpen(page, 'a')).toBe(false);
      expect(events.map((list) => list.length)).toEqual([0, 0, 0]);
    });

    // A click on slotted summary content crosses the shadow boundary, which the mock DOM does not model: see the e2e test.
    it('click on the title, the arrow and the header padding toggles', async () => {
      const page = await render(withActions);
      const shadow = header(page, 'a').shadowRoot;
      const toggles = record(page, el(page, '#a'), 'uaiToggle');
      const targets = [
        shadow.querySelector('.header__title') as HTMLElement,
        shadow.querySelector('.header__arrow') as HTMLElement,
        shadow.querySelector('.header') as HTMLElement,
      ];
      for (const target of targets) {
        target.click();
        await settle(page);
      }
      expect(toggles).toEqual([{ value: true }, { value: false }, { value: true }]);
    });
  });
});
