import { newSpecPage } from '@stencil/core/testing';
import { UaiNavTree } from '../uai-nav-tree';
import { UaiNavTreeItem } from '../uai-nav-tree-item';
import { UaiNavTreeGroup } from '../uai-nav-tree-group';
import { visibleNodes } from '../uai-nav-tree-keyboard';

const components = [UaiNavTree, UaiNavTreeItem, UaiNavTreeGroup];
const render = (html: string) => newSpecPage({ components, html });
const header = (element: Element) => element.shadowRoot.querySelector('.header') as HTMLElement;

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
    expect(row.getAttribute('role')).toBe('treeitem');
    expect(row.getAttribute('aria-label')).toBe('Campanhas: 3 ativas');
    expect(row.getAttribute('data-test')).toBe('menu');
    expect(row.textContent).toContain('Campanhas');
    expect(row.textContent).toContain('3 ativas');
  });

  it('toggles on click and emits uaiToogleChange; the children show only while open, with aria-expanded', async () => {
    const page = await render(MENU);
    const a = page.body.querySelector('#a') as HTMLUaiNavTreeElement;
    const changes = jest.fn();
    a.addEventListener('uaiToogleChange', (event: CustomEvent) => changes(event.detail.value));
    expect(header(a).getAttribute('aria-expanded')).toBe('false');
    header(a).click();
    await page.waitForChanges();
    expect(a.isOpen).toBe(true);
    expect(changes).toHaveBeenCalledWith(true);
    expect(header(a).getAttribute('aria-expanded')).toBe('true');
    expect((a.shadowRoot.querySelector('.children') as HTMLElement).hasAttribute('hidden')).toBe(false);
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
    expect(header(tree).getAttribute('tabindex')).toBe('-1');
    expect(header(tree).getAttribute('aria-disabled')).toBe('true');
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
    expect(header(page.root).getAttribute('aria-busy')).toBe('true');
  });
});

describe('uai-nav-tree extensions', () => {
  it('selected: aria-current="page" and the selected look', async () => {
    const page = await render('<uai-nav-tree text="A" selected></uai-nav-tree>');
    expect(header(page.root).getAttribute('aria-current')).toBe('page');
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
    const node = page.body.querySelector('uai-nav-tree');
    expect(node.shadowRoot.querySelector('.header__text')).toBeNull();
    expect(node.shadowRoot.querySelector('uai-tooltip').getAttribute('tooltip-text')).toBe('Campanhas');
    expect(header(node).getAttribute('aria-label')).toBe('Campanhas');
  });

  it('hasSubpanel: a › chevron on a leaf; with children, ⌄/⌃', async () => {
    const leaf = await render('<uai-nav-tree-item text="A" has-subpanel></uai-nav-tree-item>');
    expect(leaf.root.shadowRoot.querySelector('.header__chevron').getAttribute('name')).toBe('arrow-right');
    const parent = await render(
      '<uai-nav-tree text="A" is-open><uai-nav-tree-item text="B"></uai-nav-tree-item></uai-nav-tree>',
    );
    expect(parent.root.shadowRoot.querySelector('.header__chevron').getAttribute('name')).toBe('arrow-up');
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
    header(item).dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    await page.waitForChanges();
    expect(item.isOpen).toBe(true);
    header(item).dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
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
    header(a).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    await page.waitForChanges();
    expect(a.isOpen).toBe(true);
    header(a).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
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
    expect(header(parent).hasAttribute('aria-current')).toBe(false);
    const marked = Array.from(page.body.querySelectorAll('uai-nav-tree, uai-nav-tree-item')).filter((node) =>
      header(node).classList.contains('header--selected'),
    );
    expect(marked.map((node) => node.id)).toEqual(['s']);
  });
});
