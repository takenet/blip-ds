import { setTagTransformer } from '@stencil/core';
import { newSpecPage, SpecPage } from '@stencil/core/testing';
import { createTagTransformer } from '../../../utils/tag-scope';
import { UaiNavTree } from '../uai-nav-tree';
import { UaiNavTreeItem } from '../uai-nav-tree-item';
import { UaiNavTreeGroup } from '../uai-nav-tree-group';
import { visibleNodes } from '../uai-nav-tree-keyboard';

// Apps such as the Blip Solutions MFE register the components as `<prefix>-uai-*` (see scopeTags), so the keyboard
// (roving tabindex and arrows) must find the nodes under the registered names (SOLFAC-291).
const PREFIX = 'ds-test';
const [TREE, ITEM, GROUP] = ['uai-nav-tree', 'uai-nav-tree-item', 'uai-nav-tree-group'].map(
  (name) => `${PREFIX}-${name}`,
);

const components = [UaiNavTree, UaiNavTreeItem, UaiNavTreeGroup];
const render = (html: string) => newSpecPage({ components, html });
const node = (element: Element) => element.shadowRoot.querySelector('.node') as HTMLElement;
const byId = (page: SpecPage, id: string) => page.body.querySelector(`#${id}`) as HTMLUaiNavTreeElement;
const stops = (page: SpecPage) =>
  Array.from(page.body.querySelectorAll(`${TREE}, ${ITEM}`))
    .filter((element) => node(element).getAttribute('tabindex') === '0')
    .map((element) => element.id);

const MENU = `
  <${GROUP}>
    <${TREE} id="a" icon="megaphone" text="Campanhas">
      <${ITEM} id="a1" text="Anúncios"></${ITEM}>
    </${TREE}>
    <${TREE} id="b" icon="megaphone" text="Atendimento"></${TREE}>
    <${TREE} id="c" icon="megaphone" text="Monitor"></${TREE}>
  </${GROUP}>`;

describe('uai-nav-tree keyboard with scoped tags', () => {
  beforeAll(() => setTagTransformer(createTagTransformer(PREFIX)));
  afterAll(() => setTagTransformer((name) => name));

  it('registers the components under the scoped names', async () => {
    const page = await render(MENU);
    expect(byId(page, 'a').shadowRoot).toBeTruthy();
    expect(page.body.querySelector(GROUP).getAttribute('role')).toBe('tree');
  });

  it('finds the nodes of the tree: the shown ones, in reading order', async () => {
    const page = await render(MENU);
    expect(visibleNodes(byId(page, 'a')).map((element) => element.id)).toEqual(['a', 'b', 'c']);
    await byId(page, 'a').open();
    await page.waitForChanges();
    expect(visibleNodes(byId(page, 'a')).map((element) => element.id)).toEqual(['a', 'a1', 'b', 'c']);
  });

  it('keeps one tab stop per tree: the first node, or the selected one', async () => {
    const page = await render(MENU);
    expect(stops(page)).toEqual(['a']);
    const selected = await render(MENU.replace('id="c"', 'id="c" selected'));
    expect(stops(selected)).toEqual(['c']);
  });

  it('moves the tab stop with ↓ and ↑', async () => {
    const page = await render(MENU);
    node(byId(page, 'a')).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    await page.waitForChanges();
    expect(stops(page)).toEqual(['b']);
    node(byId(page, 'b')).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
    await page.waitForChanges();
    expect(stops(page)).toEqual(['a']);
  });

  it('without a group, the outermost node is the tree (root.matches with the scoped names)', async () => {
    const page = await render(`
      <${TREE} id="r" icon="megaphone" text="Campanhas" is-open>
        <${ITEM} id="r1" text="Anúncios"></${ITEM}>
        <${ITEM} id="r2" text="Mensagens"></${ITEM}>
      </${TREE}>`);
    expect(visibleNodes(byId(page, 'r1')).map((element) => element.id)).toEqual(['r', 'r1', 'r2']);
    expect(stops(page)).toEqual(['r']);
  });
});

describe('uai-nav-tree with scoped tags: group and guide line (review #1263)', () => {
  beforeAll(() => setTagTransformer(createTagTransformer(PREFIX)));
  afterAll(() => setTagTransformer((name) => name));

  it('the group finds its nodes: openAll and closeAll reach them', async () => {
    const page = await render(MENU.replace(`<${GROUP}>`, `<${GROUP} collapse="multiple">`));
    const group = page.body.querySelector(GROUP) as HTMLUaiNavTreeGroupElement;
    await group.openAll();
    await page.waitForChanges();
    expect(['a', 'b', 'c'].map((id) => byId(page, id).isOpen)).toEqual([true, true, true]);
    await group.closeAll();
    await page.waitForChanges();
    expect(['a', 'b', 'c'].map((id) => byId(page, id).isOpen)).toEqual([false, false, false]);
  });

  it('collapse single: opening one node closes the others', async () => {
    const page = await render(MENU);
    await byId(page, 'a').open();
    await page.waitForChanges();
    await byId(page, 'b').open();
    await page.waitForChanges();
    expect(['a', 'b', 'c'].map((id) => byId(page, id).isOpen)).toEqual([false, true, false]);
  });

  it('an item added later re-renders its siblings: the guide line follows', async () => {
    // The spec environment has no MutationObserver: a stand-in keeps the callbacks, the test fires them.
    const changed: Array<() => void> = [];
    const original = (globalThis as any).MutationObserver;
    (globalThis as any).MutationObserver = class {
      constructor(callback: () => void) {
        changed.push(callback);
      }
      observe() {}
      disconnect() {}
    };
    try {
      const page = await render(
        `<${TREE} id="r" text="Campanhas" is-open><${ITEM} id="r1" text="1"></${ITEM}></${TREE}>`,
      );
      const guide = (id: string) => page.body.querySelector(`#${id}`).getAttribute('data-guide');
      expect(guide('r1')).toBe('single');
      const added = page.doc.createElement(ITEM);
      added.id = 'r2';
      added.setAttribute('text', '2');
      byId(page, 'r').appendChild(added);
      changed.forEach((callback) => callback());
      await page.waitForChanges();
      expect([guide('r1'), guide('r2')]).toEqual(['first', 'last']);
    } finally {
      (globalThis as any).MutationObserver = original;
    }
  });
});
