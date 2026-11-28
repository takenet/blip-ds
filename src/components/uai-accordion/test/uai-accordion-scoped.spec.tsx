import { setTagTransformer } from '@stencil/core';
import { newSpecPage, SpecPage } from '@stencil/core/testing';
import { createTagTransformer } from '../../../utils/tag-scope';
import { UaiAccordion } from '../uai-accordion';
import { UaiAccordionGroup } from '../../uai-accordion-group/uai-accordion-group';
import { UaiAccordionHeader } from '../../uai-accordion-header/uai-accordion-header';
import { UaiAccordionBody } from '../../uai-accordion-body/uai-accordion-body';

// Apps such as the Blip Solutions MFE register the components as `<prefix>-uai-*` (see scopeTags), so the family must
// find its header, body, item and group under the registered names.
const PREFIX = 'ds-test';
const tag = (name: string) => `${PREFIX}-${name}`;
const [ITEM, GROUP, HEADER, BODY] = [
  'uai-accordion',
  'uai-accordion-group',
  'uai-accordion-header',
  'uai-accordion-body',
].map(tag);

const components = [UaiAccordion, UaiAccordionGroup, UaiAccordionHeader, UaiAccordionBody];

const item = (id: string, attrs = '', content = 'Content') =>
  `<${ITEM} id="${id}" ${attrs}>
    <${HEADER} accordion-title="Title ${id}"></${HEADER}>
    <${BODY}>${content}</${BODY}>
  </${ITEM}>`;

const render = (html: string) => newSpecPage({ components, html });

const el = (page: SpecPage, selector: string) => page.body.querySelector(selector) as any;
const header = (page: SpecPage, id: string) => el(page, `#${id} > ${HEADER}`);
const body = (page: SpecPage, id: string) => el(page, `#${id} > ${BODY}`);
const toggleOf = (headerEl: HTMLElement) => headerEl.shadowRoot.querySelector('.header__toggle') as HTMLElement;
const isOpen = (page: SpecPage, id: string) => toggleOf(header(page, id)).getAttribute('aria-expanded') === 'true';
const bodyShown = (page: SpecPage, id: string) => body(page, id).classList.contains('uai-accordion-body--open');

const settle = async (page: SpecPage) => {
  await page.waitForChanges();
  await page.waitForChanges();
};

const click = async (page: SpecPage, id: string) => {
  toggleOf(header(page, id)).click();
  await settle(page);
};

describe('uai-accordion family with scoped tags', () => {
  beforeAll(() => setTagTransformer(createTagTransformer(PREFIX)));
  afterAll(() => setTagTransformer((name) => name));

  it('registers the components under the scoped names', async () => {
    const page = await render(item('a'));
    expect(page.body.querySelector(ITEM).shadowRoot).toBeTruthy();
    expect(page.body.querySelector(BODY).shadowRoot).toBeTruthy();
  });

  it('opens the body when the header is clicked and links header and body', async () => {
    const page = await render(item('a'));
    expect(bodyShown(page, 'a')).toBe(false);
    await click(page, 'a');
    expect(isOpen(page, 'a')).toBe(true);
    expect(body(page, 'a').expanded).toBe(true);
    expect(bodyShown(page, 'a')).toBe(true);
    expect(header(page, 'a').controls).toBe(body(page, 'a').id);
    expect(body(page, 'a').getAttribute('aria-labelledby')).toBe(header(page, 'a').id);
  });

  it('opens with startOpen and through the header and body methods', async () => {
    const page = await render(`${item('a', 'start-open')}${item('b')}`);
    expect(isOpen(page, 'a')).toBe(true);
    expect(bodyShown(page, 'a')).toBe(true);

    await body(page, 'b').open();
    await settle(page);
    expect(isOpen(page, 'b')).toBe(true);
    await header(page, 'b').close();
    await settle(page);
    expect(isOpen(page, 'b')).toBe(false);
  });

  it('keeps a nested accordion apart from the outer one', async () => {
    const page = await render(item('outer', '', item('inner')));
    await click(page, 'inner');
    expect(isOpen(page, 'inner')).toBe(true);
    expect(isOpen(page, 'outer')).toBe(false);

    await click(page, 'outer');
    expect(isOpen(page, 'outer')).toBe(true);
    expect(header(page, 'outer').controls).toBe(body(page, 'outer').id);
    await click(page, 'outer');
    expect(isOpen(page, 'outer')).toBe(false);
    expect(isOpen(page, 'inner')).toBe(true);
  });

  it('closes the other items of a single group', async () => {
    const page = await render(`<${GROUP} id="g">${item('a')}${item('b')}${item('c')}</${GROUP}>`);
    await click(page, 'a');
    await click(page, 'b');
    expect([isOpen(page, 'a'), isOpen(page, 'b'), isOpen(page, 'c')]).toEqual([false, true, false]);
  });

  it('opens only the first startOpen item of a single group', async () => {
    const page = await render(`<${GROUP}>${item('a', 'start-open')}${item('b', 'start-open')}</${GROUP}>`);
    expect([isOpen(page, 'a'), isOpen(page, 'b')]).toEqual([true, false]);
  });

  it('does not count nor collapse the items of a nested accordion', async () => {
    const nested = `<${GROUP} id="inner-group">${item('n1')}${item('n2')}</${GROUP}>`;
    const page = await render(`<${GROUP} id="g">${item('a', '', nested)}${item('b')}</${GROUP}>`);
    await click(page, 'n1');
    await click(page, 'a');
    await click(page, 'n2');
    expect(isOpen(page, 'a')).toBe(true);
    expect([isOpen(page, 'n1'), isOpen(page, 'n2')]).toEqual([false, true]);

    await el(page, '#g').closeAll();
    await settle(page);
    expect([isOpen(page, 'a'), isOpen(page, 'b'), isOpen(page, 'n2')]).toEqual([false, false, true]);

    // openAll(1) skips the item at index 1, which is b only when the nested items are not counted.
    await el(page, '#g').openAll(1);
    await settle(page);
    expect([isOpen(page, 'a'), isOpen(page, 'b'), isOpen(page, 'n1')]).toEqual([true, false, false]);
  });
});
