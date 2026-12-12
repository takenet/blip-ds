import { E2EPage, newE2EPage } from '@stencil/core/testing';

const create = (body: string): Promise<E2EPage> =>
  newE2EPage({ html: `<meta charset="utf-8"><uai-theme-provider theme="light">${body}</uai-theme-provider>` });

/** The id of the node whose treeitem has the focus (the focus is inside its shadow root). */
const focusedNode = (page: E2EPage) => page.evaluate(() => document.activeElement?.id ?? '');
const focusTreeitem = (page: E2EPage, id: string) =>
  page.evaluate((i) => (document.getElementById(i).shadowRoot.querySelector('.node') as HTMLElement).focus(), id);
const isOpen = (page: E2EPage, id: string) => page.evaluate((i) => (document.getElementById(i) as any).isOpen, id);

/** The browser's accessibility tree, roles and names only, without the generic wrappers. */
async function roles(page: E2EPage) {
  const snapshot = await page.accessibility.snapshot({ interestingOnly: false });
  const walk = (node: any): any => {
    const children = (node.children ?? []).map(walk).flat();
    if (['tree', 'treeitem', 'group'].includes(node.role))
      return [{ role: node.role, name: node.name || undefined, children }];
    return children;
  };
  return walk(snapshot);
}

const MENU = `
  <uai-nav-tree-group collapse="multiple" tree-label="Menu">
    <uai-nav-tree id="a" icon="megaphone" text="Campanhas" is-open>
      <uai-nav-tree-item id="a0" text="Desligado" disable></uai-nav-tree-item>
      <uai-nav-tree-item id="a1" text="Anuncios" selected></uai-nav-tree-item>
      <uai-nav-tree-item id="a2" text="Mensagens"></uai-nav-tree-item>
    </uai-nav-tree>
    <uai-nav-tree id="b" icon="megaphone" text="Atendimento" disable></uai-nav-tree>
    <uai-nav-tree id="c" icon="megaphone" text="Monitor" loading><uai-nav-tree-item text="X"></uai-nav-tree-item></uai-nav-tree>
  </uai-nav-tree-group>
  <button id="after">depois</button>`;

describe('uai-nav-tree accessibility (browser)', () => {
  it('the tree owns its treeitems and each expandable treeitem owns its group, with or without uai-nav-tree-group', async () => {
    const page = await create(MENU);
    const [tree] = await roles(page);
    expect(tree.role).toBe('tree');
    expect(tree.name).toBe('Menu');
    const campanhas = tree.children[0];
    expect(campanhas.role).toBe('treeitem');
    expect(campanhas.children[0].role).toBe('group');
    expect(campanhas.children[0].children.map((item) => item.name)).toEqual(['Desligado', 'Anuncios', 'Mensagens']);

    const legacy = await create(
      `<uai-nav-tree text="Campanhas" is-open><uai-nav-tree-item text="Anuncios"></uai-nav-tree-item></uai-nav-tree>`,
    );
    const [root] = await roles(legacy);
    expect(root.role).toBe('tree');
    expect(root.children[0].role).toBe('treeitem');
    expect(root.children[0].children[0].role).toBe('group');
    expect(root.children[0].children[0].children[0].name).toBe('Anuncios');
  });

  it('one tab stop per tree (the selected node): Tab goes in on it and leaves on the next', async () => {
    const page = await create(`<button id="before">antes</button>${MENU}`);
    await page.evaluate(() => (document.getElementById('before') as HTMLElement).focus());
    await page.keyboard.press('Tab');
    expect(await focusedNode(page)).toBe('a1');
    await page.keyboard.press('Tab');
    expect(await focusedNode(page)).toBe('after');
  });

  it('the arrows skip disabled nodes (→ enters the first reachable child); → does not open a loading node', async () => {
    const page = await create(MENU);
    await focusTreeitem(page, 'a');
    await page.keyboard.press('ArrowRight');
    expect(await focusedNode(page)).toBe('a1');
    await page.keyboard.press('ArrowDown');
    expect(await focusedNode(page)).toBe('a2');
    await page.keyboard.press('ArrowDown');
    expect(await focusedNode(page)).toBe('c');
    await page.keyboard.press('ArrowRight');
    await page.waitForChanges();
    expect(await isOpen(page, 'c')).toBe(false);
    await page.keyboard.press('ArrowUp');
    expect(await focusedNode(page)).toBe('a2');
    await page.keyboard.press('ArrowLeft');
    expect(await focusedNode(page)).toBe('a');
    await page.keyboard.press('ArrowLeft');
    await page.waitForChanges();
    expect(await isOpen(page, 'a')).toBe(false);
  });

  it('Space toggles a parent; Enter on a link follows its address', async () => {
    const page = await create(
      `<uai-nav-tree id="p" text="Pai"><uai-nav-tree-item id="l" text="Link" href="#destino"></uai-nav-tree-item></uai-nav-tree>`,
    );
    await focusTreeitem(page, 'p');
    await page.keyboard.press('Space');
    await page.waitForChanges();
    expect(await isOpen(page, 'p')).toBe(true);
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => location.hash)).toBe('#destino');
  });

  it('opens and closes with an animation: fast Space presses end in the last state, settled once open', async () => {
    const page = await create(
      `<uai-nav-tree id="p" text="Pai"><uai-nav-tree-item text="Filho"></uai-nav-tree-item></uai-nav-tree>`,
    );
    await focusTreeitem(page, 'p');
    for (let i = 0; i < 3; i++) await page.keyboard.press('Space');
    await page.waitForChanges();
    expect(await isOpen(page, 'p')).toBe(true);
    await new Promise((resolve) => setTimeout(resolve, 400));
    const settled = await page.evaluate(() =>
      document.getElementById('p').shadowRoot.querySelector('.children').classList.contains('children--settled'),
    );
    expect(settled).toBe(true);
    await page.keyboard.press('Space');
    await page.waitForChanges();
    expect(
      await page.evaluate(() =>
        document.getElementById('p').shadowRoot.querySelector('.children').hasAttribute('inert'),
      ),
    ).toBe(true);
  });

  it('with reduced motion, nothing animates: the group is settled at once', async () => {
    const page = await create(
      `<uai-nav-tree id="p" text="Pai"><uai-nav-tree-item text="Filho"></uai-nav-tree-item></uai-nav-tree>`,
    );
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.evaluate(() => (document.getElementById('p') as any).open());
    await page.waitForChanges();
    const state = await page.evaluate(() => {
      const group = document.getElementById('p').shadowRoot.querySelector('.children') as HTMLElement;
      return {
        settled: group.classList.contains('children--settled'),
        transition: getComputedStyle(group).transitionProperty,
      };
    });
    expect(state.settled).toBe(true);
    expect(state.transition).toBe('none');
  });

  it('the items fit in the tree: the same right edge and chevron column as the parent, even with a long text', async () => {
    const page = await create(`<div id="box" style="width:300px"><uai-nav-tree-group>
      <uai-nav-tree id="p" icon="megaphone" text="Campanhas" is-open>
        <uai-nav-tree-item text="Anuncios" selected has-subpanel></uai-nav-tree-item>
        <uai-nav-tree-item text="Um item com um texto bem longo que nao cabe na largura do menu" has-subpanel></uai-nav-tree-item>
      </uai-nav-tree>
    </uai-nav-tree-group></div>`);
    const measure = await page.evaluate(() => {
      const box = document.getElementById('box').getBoundingClientRect();
      const p = document.getElementById('p');
      const right = (element: Element) => Math.round(element.getBoundingClientRect().right - box.left);
      const rows = [p, ...Array.from(p.querySelectorAll('uai-nav-tree-item'))].map((node) => ({
        row: right(node.shadowRoot.querySelector('.header')),
        chevron: right(node.shadowRoot.querySelector('.header__chevron')),
        background: getComputedStyle(node.shadowRoot.querySelector('.header')).backgroundColor,
      }));
      return rows;
    });
    expect(new Set(measure.map((item) => item.row))).toEqual(new Set([300]));
    expect(new Set(measure.map((item) => item.chevron)).size).toBe(1);
    // The open parent has no background (only the selected item is marked).
    expect(measure[0].background).toBe('rgba(0, 0, 0, 0)');
  });

  it('only the icon: focusing a node by the keyboard shows its tooltip', async () => {
    const page = await create(
      `<button id="before">antes</button><uai-nav-tree-group icon-only><uai-nav-tree id="i" icon="megaphone" text="Campanhas"></uai-nav-tree></uai-nav-tree-group>`,
    );
    await page.evaluate(() => (document.getElementById('before') as HTMLElement).focus());
    await page.keyboard.press('Tab');
    await page.waitForChanges();
    const visible = await page.evaluate(() => {
      const tip = document.getElementById('i').shadowRoot.querySelector('uai-tooltip');
      return Boolean(tip.shadowRoot.querySelector('.tooltip__tip--visible'));
    });
    expect(visible).toBe(true);
  });

  it('a click on a link row keeps the focus on the treeitem: the arrows go on working', async () => {
    const page = await create(`<uai-nav-tree-group>
      <uai-nav-tree id="l" text="Link" href="#um"></uai-nav-tree>
      <uai-nav-tree id="m" text="Outro"></uai-nav-tree>
    </uai-nav-tree-group>`);
    const header = await page.find('uai-nav-tree#l >>> .header');
    await header.click();
    expect(await focusedNode(page)).toBe('l');
    await page.keyboard.press('ArrowDown');
    expect(await focusedNode(page)).toBe('m');
  });

  it('children that arrive after the load are shown, and the siblings redraw their guide line', async () => {
    const page = await create(`<uai-nav-tree id="p" text="P" is-open></uai-nav-tree>`);
    const state = async () =>
      page.evaluate(() => {
        const tree = document.getElementById('p');
        return {
          group: Boolean(tree.shadowRoot.querySelector('.children slot')),
          guides: Array.from(tree.querySelectorAll('uai-nav-tree-item')).map((item) => item.getAttribute('data-guide')),
        };
      });
    expect((await state()).group).toBe(false);
    await page.evaluate(() => {
      const item = document.createElement('uai-nav-tree-item');
      item.setAttribute('text', 'A');
      document.getElementById('p').appendChild(item);
    });
    await page.waitForChanges();
    expect(await state()).toEqual({ group: true, guides: ['single'] });
    await page.evaluate(() => {
      const item = document.createElement('uai-nav-tree-item');
      item.setAttribute('text', 'B');
      document.getElementById('p').appendChild(item);
    });
    await page.waitForChanges();
    expect((await state()).guides).toEqual(['first', 'last']);
  });

  it('a node moved in the DOM (a keyed list reordered) keeps watching its children', async () => {
    const page = await create(
      `<div id="list"><uai-nav-tree id="a" text="A" is-open></uai-nav-tree><uai-nav-tree id="b" text="B"></uai-nav-tree></div>`,
    );
    await page.evaluate(() => {
      const list = document.getElementById('list');
      list.insertBefore(document.getElementById('b'), document.getElementById('a'));
      const item = document.createElement('uai-nav-tree-item');
      item.setAttribute('text', 'Tardio');
      document.getElementById('a').appendChild(item);
    });
    await page.waitForChanges();
    expect(
      await page.evaluate(() => Boolean(document.getElementById('a').shadowRoot.querySelector('.children slot'))),
    ).toBe(true);
  });

  it('spacing/3xs between the group nodes, with the branch closed or open; open, also between the row and its children', async () => {
    const page = await create(`<div style="width:300px"><uai-nav-tree-group>
      <uai-nav-tree id="c" text="Campanhas"><uai-nav-tree-item text="A"></uai-nav-tree-item></uai-nav-tree>
      <uai-nav-tree id="a" text="Atendimento" is-open><uai-nav-tree-item text="Filas"></uai-nav-tree-item></uai-nav-tree>
      <uai-nav-tree id="m" text="Monitor"></uai-nav-tree>
    </uai-nav-tree-group></div>`);
    const gaps = await page.evaluate(() => {
      const box = (id: string) => document.getElementById(id).getBoundingClientRect();
      const row = document.getElementById('a').shadowRoot.querySelector('.header').getBoundingClientRect();
      const child = document.getElementById('a').querySelector('uai-nav-tree-item').getBoundingClientRect();
      return [
        Math.round(box('a').top - box('c').bottom),
        Math.round(child.top - row.bottom),
        Math.round(box('m').top - box('a').bottom),
      ];
    });
    expect(gaps).toEqual([2, 2, 2]);
  });
});
