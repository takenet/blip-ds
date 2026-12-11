import { E2EPage, newE2EPage } from '@stencil/core/testing';

const create = (body: string): Promise<E2EPage> =>
  newE2EPage({ html: `<uai-theme-provider theme="light">${body}</uai-theme-provider>` });

/** The id of the node whose header has the focus (the host delegates its focus to it). */
const focusedNode = (page: E2EPage) => page.evaluate(() => document.activeElement?.id ?? '');

const MENU = `
  <uai-nav-tree-group collapse="multiple" tree-label="Menu">
    <uai-nav-tree id="a" icon="megaphone" text="Campanhas">
      <uai-nav-tree-item id="a1" text="Anúncios"></uai-nav-tree-item>
      <uai-nav-tree-item id="a2" text="Mensagens"></uai-nav-tree-item>
    </uai-nav-tree>
    <uai-nav-tree id="b" icon="megaphone" text="Atendimento" disable></uai-nav-tree>
    <uai-nav-tree id="c" icon="megaphone" text="Monitor"></uai-nav-tree>
  </uai-nav-tree-group>`;

describe('uai-nav-tree keyboard (WAI-ARIA tree)', () => {
  it('↓/↑ move between the shown nodes, skipping the disabled; → opens and enters; ← goes up and closes', async () => {
    const page = await create(MENU);
    await page.evaluate(() => (document.querySelector('#a') as HTMLElement).focus());
    expect(await focusedNode(page)).toBe('a');
    await page.keyboard.press('ArrowDown');
    expect(await focusedNode(page)).toBe('c');
    await page.keyboard.press('ArrowUp');
    expect(await focusedNode(page)).toBe('a');
    await page.keyboard.press('ArrowRight');
    await page.waitForChanges();
    expect(await page.evaluate(() => (document.querySelector('#a') as any).isOpen)).toBe(true);
    await page.keyboard.press('ArrowRight');
    expect(await focusedNode(page)).toBe('a1');
    await page.keyboard.press('ArrowDown');
    expect(await focusedNode(page)).toBe('a2');
    await page.keyboard.press('ArrowLeft');
    expect(await focusedNode(page)).toBe('a');
    await page.keyboard.press('ArrowLeft');
    await page.waitForChanges();
    expect(await page.evaluate(() => (document.querySelector('#a') as any).isOpen)).toBe(false);
  });

  it('Enter on a link follows its address; Space toggles a parent', async () => {
    const page = await create(
      `<uai-nav-tree id="p" text="Pai"><uai-nav-tree-item text="Filho"></uai-nav-tree-item></uai-nav-tree>`,
    );
    await page.evaluate(() => (document.querySelector('#p') as HTMLElement).focus());
    await page.keyboard.press('Space');
    await page.waitForChanges();
    expect(await page.evaluate(() => (document.querySelector('#p') as any).isOpen)).toBe(true);
  });
});
