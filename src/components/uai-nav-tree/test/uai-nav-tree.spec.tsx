import { newSpecPage } from '@stencil/core/testing';
import { UaiNavTree } from '../uai-nav-tree';
import { UaiNavTreeItem } from '../uai-nav-tree-item';
import { UaiNavTreeGroup } from '../uai-nav-tree-group';
import { visibleNodes } from '../uai-nav-tree-keyboard';

const components = [UaiNavTree, UaiNavTreeItem, UaiNavTreeGroup];
const render = (html: string) => newSpecPage({ components, html });
const header = (element: Element) => element.shadowRoot.querySelector('.header') as HTMLElement;
const node = (element: Element) => element.shadowRoot.querySelector('.node') as HTMLElement;

const MENU = `
  <uai-nav-tree-group collapse="single">
    <uai-nav-tree id="a" icon="megaphone" text="Campanhas">
      <uai-nav-tree-item id="a1" text="Anúncios"></uai-nav-tree-item>
      <uai-nav-tree-item id="a2" text="Mensagens"></uai-nav-tree-item>
    </uai-nav-tree>
    <uai-nav-tree id="b" icon="megaphone" text="Atendimento">
      <uai-nav-tree-item id="b1" text="Filas"></uai-nav-tree-item>
    </uai-nav-tree>
    <uai-nav-tree id="c" icon="megaphone" text="Monitor"></uai-nav-tree>
  </uai-nav-tree-group>`;

describe('uai-nav-tree (1:1 with bds-nav-tree)', () => {
  it('has the same defaults as bds-nav-tree, and the optional extensions off', async () => {
    const page = await render('<uai-nav-tree text="Campanhas"></uai-nav-tree>');
    const tree = page.rootInstance as UaiNavTree;
    expect(tree.collapse).toBe('single');
    expect(tree.isOpen).toBe(false);
    expect(tree.icon).toBeNull();
    expect(tree.secondaryText).toBeNull();
    expect(tree.dataTest).toBeNull();
    expect(tree.loading).toBe(false);
    expect(tree.disable).toBe(false);
    expect(tree.selected).toBe(false);
    expect(tree.href).toBeNull();
    expect(tree.iconOnly).toBe(false);
    expect(tree.hasSubpanel).toBe(false);
  });

  it('renders the text, the secondary text, data-test and the treeitem with its accessible name', async () => {
    const page = await render(
      '<uai-nav-tree text="Campanhas" secondary-text="3 ativas" data-test="menu"></uai-nav-tree>',
    );
    const row = header(page.root);
    expect(node(page.root).getAttribute('role')).toBe('treeitem');
    // Named by the visible text (text + secondary text); no aria-label hiding the content.
    expect(node(page.root).getAttribute('aria-labelledby')).toBe('text');
    expect(node(page.root).hasAttribute('aria-label')).toBe(false);
    expect(row.getAttribute('data-test')).toBe('menu');
    expect(row.textContent).toContain('Campanhas');
    expect(row.textContent).toContain('3 ativas');
  });

  it('toggles on click and emits uaiToogleChange; the children show only while open, with aria-expanded', async () => {
    const page = await render(MENU);
    const a = page.body.querySelector('#a') as HTMLUaiNavTreeElement;
    const changes = jest.fn();
    a.addEventListener('uaiToogleChange', (event: CustomEvent) => changes(event.detail.value));
    expect(node(a).getAttribute('aria-expanded')).toBe('false');
    header(a).click();
    await page.waitForChanges();
    expect(a.isOpen).toBe(true);
    expect(changes).toHaveBeenCalledWith(true);
    expect(node(a).getAttribute('aria-expanded')).toBe('true');
    const group = a.shadowRoot.querySelector('.children') as HTMLElement;
    expect(group.classList.contains('children--open')).toBe(true);
    expect(group.hasAttribute('inert')).toBe(false);
  });

  it('methods toggle, open, close; disabled does not toggle', async () => {
    const page = await render('<uai-nav-tree text="A"><uai-nav-tree-item text="B"></uai-nav-tree-item></uai-nav-tree>');
    const tree = page.root as HTMLUaiNavTreeElement;
    await tree.open();
    expect(tree.isOpen).toBe(true);
    await tree.close();
    expect(tree.isOpen).toBe(false);
    await tree.toggle();
    expect(tree.isOpen).toBe(true);
    tree.disable = true;
    await page.waitForChanges();
    await tree.toggle();
    expect(tree.isOpen).toBe(true);
    expect(node(tree).getAttribute('tabindex')).toBe('-1');
    expect(node(tree).getAttribute('aria-disabled')).toBe('true');
  });

  it('collapse single: opening one closes the others; multiple keeps them open', async () => {
    const page = await render(MENU);
    const [a, b] = ['#a', '#b'].map((id) => page.body.querySelector(id) as HTMLUaiNavTreeElement);
    const closeAll = jest.fn();
    page.body.querySelector('uai-nav-tree-group').addEventListener('uaiNavTreeGroupCloseAll', closeAll);
    await a.open();
    await page.waitForChanges();
    await b.open();
    await page.waitForChanges();
    expect(a.isOpen).toBe(false);
    expect(b.isOpen).toBe(true);
    expect(closeAll).toHaveBeenCalled();

    const multiple = await render(MENU.replace('collapse="single"', 'collapse="multiple"'));
    const [ma, mb] = ['#a', '#b'].map((id) => multiple.body.querySelector(id) as HTMLUaiNavTreeElement);
    await ma.open();
    await multiple.waitForChanges();
    await mb.open();
    await multiple.waitForChanges();
    expect(ma.isOpen && mb.isOpen).toBe(true);
  });

  it('the group: openAll and closeAll with their events, and role tree named by treeLabel', async () => {
    const page = await render(MENU.replace('collapse="single"', 'collapse="multiple" tree-label="Menu"'));
    const group = page.body.querySelector('uai-nav-tree-group') as HTMLUaiNavTreeGroupElement;
    const opened = jest.fn();
    group.addEventListener('uaiNavTreeGroupOpenAll', opened);
    await group.openAll();
    await page.waitForChanges();
    expect(opened).toHaveBeenCalled();
    expect(
      Array.from(page.body.querySelectorAll('uai-nav-tree')).every((node: HTMLUaiNavTreeElement) => node.isOpen),
    ).toBe(true);
    await group.closeAll();
    await page.waitForChanges();
    expect(
      Array.from(page.body.querySelectorAll('uai-nav-tree')).some((node: HTMLUaiNavTreeElement) => node.isOpen),
    ).toBe(false);
    expect(group.getAttribute('role')).toBe('tree');
    expect(group.getAttribute('aria-label')).toBe('Menu');
  });

  it('loading: a spinner in place of the icon and clicks are ignored', async () => {
    const page = await render(
      '<uai-nav-tree text="A" icon="megaphone" loading><uai-nav-tree-item text="B"></uai-nav-tree-item></uai-nav-tree>',
    );
    expect(page.root.shadowRoot.querySelector('.header__spinner')).not.toBeNull();
    expect(page.root.shadowRoot.querySelector('.header__icon')).toBeNull();
    header(page.root).click();
    await page.waitForChanges();
    expect((page.root as HTMLUaiNavTreeElement).isOpen).toBe(false);
    expect(node(page.root).getAttribute('aria-busy')).toBe('true');
  });
});

describe('uai-nav-tree extensions', () => {
  it('selected: aria-current="page" and the selected look', async () => {
    const page = await render('<uai-nav-tree text="A" selected></uai-nav-tree>');
    expect(node(page.root).getAttribute('aria-current')).toBe('page');
    expect(header(page.root).classList.contains('header--selected')).toBe(true);
  });

  it('href and target: the row is a native link', async () => {
    const page = await render(
      '<uai-nav-tree-item text="Anúncios" href="/anuncios" target="_blank"></uai-nav-tree-item>',
    );
    const row = header(page.root);
    expect(row.tagName).toBe('A');
    expect(row.getAttribute('href')).toBe('/anuncios');
    expect(row.getAttribute('target')).toBe('_blank');
  });

  it('iconOnly (on the node or the group): only the icon, the text in a tooltip and the aria-label', async () => {
    const page = await render(
      '<uai-nav-tree-group icon-only><uai-nav-tree icon="megaphone" text="Campanhas"></uai-nav-tree></uai-nav-tree-group>',
    );
    const tree = page.body.querySelector('uai-nav-tree');
    expect(tree.shadowRoot.querySelector('.header__text')).toBeNull();
    expect(tree.shadowRoot.querySelector('uai-tooltip').getAttribute('tooltip-text')).toBe('Campanhas');
    expect(node(tree).getAttribute('aria-label')).toBe('Campanhas');
  });

  it('hasSubpanel: a › chevron on a leaf; with children, ⌄/⌃', async () => {
    const leaf = await render('<uai-nav-tree-item text="A" has-subpanel></uai-nav-tree-item>');
    expect(leaf.root.shadowRoot.querySelector('.header__chevron').getAttribute('name')).toBe('arrow-right');
    const parent = await render(
      '<uai-nav-tree text="A" is-open><uai-nav-tree-item text="B"></uai-nav-tree-item></uai-nav-tree>',
    );
    // One chevron, turned by the CSS while open.
    expect(parent.root.shadowRoot.querySelector('.header__chevron').getAttribute('name')).toBe('arrow-down');
    expect(header(parent.root).classList.contains('header--open')).toBe(true);
  });
});

describe('uai-nav-tree-item (1:1 with bds-nav-tree-item)', () => {
  it('collapse single among siblings: activating one closes the others', async () => {
    const page = await render(MENU);
    const [a1, a2] = ['#a1', '#a2'].map((id) => page.body.querySelector(id) as HTMLUaiNavTreeItemElement);
    header(a1).click();
    await page.waitForChanges();
    header(a2).click();
    await page.waitForChanges();
    expect(a1.isOpen).toBe(false);
    expect(a2.isOpen).toBe(true);
  });

  it('keyboard: Enter and Space activate', async () => {
    const page = await render('<uai-nav-tree-item text="A"></uai-nav-tree-item>');
    const item = page.root as HTMLUaiNavTreeItemElement;
    node(item).dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    await page.waitForChanges();
    expect(item.isOpen).toBe(true);
    node(item).dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
    await page.waitForChanges();
    expect(item.isOpen).toBe(false);
  });
});

describe('tree keyboard', () => {
  it('the keyboard reaches the shown nodes only: the children of a closed node and disabled ones are skipped', async () => {
    const page = await render(MENU);
    const a = page.body.querySelector('#a') as HTMLUaiNavTreeElement;
    expect(visibleNodes(a).map((node) => node.id)).toEqual(['a', 'b', 'c']);
    await a.open();
    await page.waitForChanges();
    (page.body.querySelector('#c') as HTMLUaiNavTreeElement).disable = true;
    await page.waitForChanges();
    expect(visibleNodes(a).map((node) => node.id)).toEqual(['a', 'a1', 'a2', 'b']);
  });

  it('→ opens a closed parent and ← closes it', async () => {
    const page = await render(MENU);
    const a = page.body.querySelector('#a') as HTMLUaiNavTreeElement;
    node(a).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    await page.waitForChanges();
    expect(a.isOpen).toBe(true);
    node(a).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    await page.waitForChanges();
    expect(a.isOpen).toBe(false);
  });
});

describe('uai-nav-tree-item guide line', () => {
  it('each item knows its place among its siblings: single, first, middle and last', async () => {
    const page = await render(`
      <uai-nav-tree text="A" is-open>
        <uai-nav-tree-item id="i1" text="1"></uai-nav-tree-item>
        <uai-nav-tree-item id="i2" text="2"></uai-nav-tree-item>
        <uai-nav-tree-item id="i3" text="3">
          <uai-nav-tree-item id="only" text="3.1"></uai-nav-tree-item>
        </uai-nav-tree-item>
      </uai-nav-tree>`);
    const guide = (id: string) => page.body.querySelector(`#${id}`).getAttribute('data-guide');
    expect([guide('i1'), guide('i2'), guide('i3'), guide('only')]).toEqual(['first', 'middle', 'last', 'single']);
  });
});

describe('only the selected item is marked (owner, Storybook)', () => {
  it('clicking the level 1 node opens it without marking it; only the selected child is marked', async () => {
    const page = await render(`
      <uai-nav-tree-group>
        <uai-nav-tree id="p" icon="megaphone" text="Campanhas">
          <uai-nav-tree-item id="s" text="Anúncios" selected></uai-nav-tree-item>
          <uai-nav-tree-item text="Mensagens"></uai-nav-tree-item>
        </uai-nav-tree>
      </uai-nav-tree-group>`);
    const parent = page.body.querySelector('#p') as HTMLUaiNavTreeElement;
    header(parent).click();
    await page.waitForChanges();
    expect(parent.isOpen).toBe(true);
    expect(header(parent).classList.contains('header--selected')).toBe(false);
    expect(node(parent).hasAttribute('aria-current')).toBe(false);
    const marked = Array.from(page.body.querySelectorAll('uai-nav-tree, uai-nav-tree-item')).filter((node) =>
      header(node).classList.contains('header--selected'),
    );
    expect(marked.map((node) => node.id)).toEqual(['s']);
  });
});

describe('Revisor #1259 r1', () => {
  it('1) the treeitem owns its group of children; without a group the root node is the tree', async () => {
    const grouped = await render(MENU);
    const a = grouped.body.querySelector('#a');
    expect(node(a).querySelector('[role="group"] slot')).not.toBeNull();
    expect(grouped.body.querySelector('uai-nav-tree-group').getAttribute('role')).toBe('tree');
    expect(a.getAttribute('role')).toBeNull();
    const standalone = await render(
      '<uai-nav-tree text="Campanhas"><uai-nav-tree-item text="A"></uai-nav-tree-item></uai-nav-tree>',
    );
    expect(standalone.root.getAttribute('role')).toBe('tree');
    expect(standalone.root.getAttribute('aria-label')).toBe('Campanhas');
  });

  it('2) one tab stop per tree: the selected node when reachable, else the first; disabled never', async () => {
    const page = await render(`
      <uai-nav-tree-group>
        <uai-nav-tree id="x" text="X" disable></uai-nav-tree>
        <uai-nav-tree id="y" text="Y"></uai-nav-tree>
        <uai-nav-tree id="z" text="Z" selected></uai-nav-tree>
      </uai-nav-tree-group>`);
    const tabindex = (id: string) => node(page.body.querySelector(`#${id}`)).getAttribute('tabindex');
    expect([tabindex('x'), tabindex('y'), tabindex('z')]).toEqual(['-1', '-1', '0']);
    const first = await render(MENU);
    const stops = Array.from(first.body.querySelectorAll('uai-nav-tree, uai-nav-tree-item')).filter(
      (element) => node(element).getAttribute('tabindex') === '0',
    );
    expect(stops.map((element) => element.id)).toEqual(['a']);
  });

  it('2) the arrows skip a disabled first child', async () => {
    const page = await render(`
      <uai-nav-tree id="p" text="P" is-open>
        <uai-nav-tree-item id="d" text="D" disable></uai-nav-tree-item>
        <uai-nav-tree-item id="e" text="E"></uai-nav-tree-item>
      </uai-nav-tree>`);
    const { firstChildOf } = await import('../uai-nav-tree-keyboard');
    expect(firstChildOf(page.body.querySelector('#p') as HTMLElement).id).toBe('e');
  });

  it('3) aria-current only for selected: an open leaf keeps the legacy look without being the current page', async () => {
    const page = await render(MENU);
    const [a1, a2] = ['#a1', '#a2'].map((id) => page.body.querySelector(id) as HTMLUaiNavTreeItemElement);
    header(a1).click();
    await page.waitForChanges();
    header(a2).click();
    await page.waitForChanges();
    expect(header(a2).classList.contains('header--selected')).toBe(true);
    expect([node(a1).getAttribute('aria-current'), node(a2).getAttribute('aria-current')]).toEqual([null, null]);
  });

  it('4) turning iconOnly on and off on the group updates the nodes without remounting', async () => {
    const page = await render(MENU);
    const group = page.body.querySelector('uai-nav-tree-group') as HTMLUaiNavTreeGroupElement;
    const a = page.body.querySelector('#a');
    expect(a.shadowRoot.querySelector('.header__text')).not.toBeNull();
    group.iconOnly = true;
    await page.waitForChanges();
    expect(a.shadowRoot.querySelector('.header__text')).toBeNull();
    group.iconOnly = false;
    await page.waitForChanges();
    expect(a.shadowRoot.querySelector('.header__text')).not.toBeNull();
  });
});

describe('the icon (Figma)', () => {
  it('stays outline in every state: default, open and selected', async () => {
    const page = await render(`
      <uai-nav-tree-group>
        <uai-nav-tree id="d" icon="megaphone" text="D"></uai-nav-tree>
        <uai-nav-tree id="o" icon="megaphone" text="O" is-open><uai-nav-tree-item text="x"></uai-nav-tree-item></uai-nav-tree>
        <uai-nav-tree id="s" icon="megaphone" text="S" selected></uai-nav-tree>
      </uai-nav-tree-group>`);
    const theme = (id: string) =>
      page.body.querySelector(`#${id}`).shadowRoot.querySelector('.header__icon').getAttribute('theme');
    expect([theme('d'), theme('o'), theme('s')]).toEqual(['outline', 'outline', 'outline']);
  });
});

describe('opening and closing (animated)', () => {
  it('closed, the group is collapsed and inert (not reachable); open, it grows; fast toggles end in the last state', async () => {
    const page = await render('<uai-nav-tree text="A"><uai-nav-tree-item text="B"></uai-nav-tree-item></uai-nav-tree>');
    const tree = page.root as HTMLUaiNavTreeElement;
    const group = () => tree.shadowRoot.querySelector('.children') as HTMLElement;
    expect(group().hasAttribute('inert')).toBe(true);
    expect(group().classList.contains('children--open')).toBe(false);
    for (let i = 0; i < 5; i++) await tree.toggle();
    await page.waitForChanges();
    expect(tree.isOpen).toBe(true);
    expect(group().classList.contains('children--open')).toBe(true);
    expect(group().hasAttribute('inert')).toBe(false);
    await tree.toggle();
    await page.waitForChanges();
    expect(group().hasAttribute('inert')).toBe(true);
    expect(group().classList.contains('children--settled')).toBe(false);
  });
});

describe('the text weight (owner)', () => {
  it('is regular when not selected and medium when selected, on both levels', async () => {
    const page = await render(`
      <uai-nav-tree id="p" text="P" is-open>
        <uai-nav-tree-item id="s" text="S" selected></uai-nav-tree-item>
        <uai-nav-tree-item id="n" text="N"></uai-nav-tree-item>
      </uai-nav-tree>`);
    const weight = (id: string) =>
      page.body.querySelector(`#${id}`).shadowRoot.querySelector('.header__title').getAttribute('bold');
    const root = page.root.shadowRoot.querySelector('.header__title').getAttribute('bold');
    expect([root, weight('s'), weight('n')]).toEqual(['regular', 'medium', 'regular']);
  });
});

describe('Kayran #1259', () => {
  it('the header-content (a counter) describes the treeitem, so it is read; only the icon is named by aria-label', async () => {
    const page = await render(
      '<uai-nav-tree text="Monitor"><uai-badge slot="header-content" number="3"></uai-badge></uai-nav-tree>',
    );
    expect(node(page.root).getAttribute('aria-describedby')).toBe('content');
    expect(page.root.shadowRoot.querySelector('#content slot[name="header-content"]')).not.toBeNull();
    const plain = await render('<uai-nav-tree text="Monitor"></uai-nav-tree>');
    expect(node(plain.root).hasAttribute('aria-describedby')).toBe(false);
    expect(plain.root.shadowRoot.querySelector('#content')).toBeNull();
  });

  it('a node born open is settled at once (nothing clipped)', async () => {
    const page = await render(
      '<uai-nav-tree text="P" is-open><uai-nav-tree-item text="A"></uai-nav-tree-item></uai-nav-tree>',
    );
    expect(page.root.shadowRoot.querySelector('.children').classList.contains('children--settled')).toBe(true);
  });
});
