import { newSpecPage } from '@stencil/core/testing';
import { UaiTableRow } from '../uai-table-row';

describe('uai-table-row', () => {
  it('has the row role and is not focusable by default', async () => {
    const page = await newSpecPage({ components: [UaiTableRow], html: '<uai-table-row></uai-table-row>' });
    expect(page.root.getAttribute('role')).toBe('row');
    expect(page.root.hasAttribute('tabindex')).toBe(false);
    expect(page.root.hasAttribute('aria-selected')).toBe(false);
    expect(page.rootInstance.variant).toBe('row');
  });

  it('reflects selected as aria-selected', async () => {
    const page = await newSpecPage({ components: [UaiTableRow], html: '<uai-table-row selected></uai-table-row>' });
    expect(page.root.getAttribute('aria-selected')).toBe('true');
  });

  it('activates a clickable row with Enter and Space', async () => {
    const page = await newSpecPage({ components: [UaiTableRow], html: '<uai-table-row clickable></uai-table-row>' });
    expect(page.root.getAttribute('tabindex')).toBe('0');
    const onClick = jest.fn();
    page.root.addEventListener('click', onClick);
    page.root.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    page.root.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    page.root.dispatchEvent(new KeyboardEvent('keydown', { key: 'a', bubbles: true }));
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('ignores keys from nested controls and non-clickable rows', async () => {
    const page = await newSpecPage({
      components: [UaiTableRow],
      html: '<uai-table-row clickable><button id="b"></button></uai-table-row>',
    });
    const onClick = jest.fn();
    page.root.addEventListener('click', onClick);
    page.root.querySelector('#b').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('applies default and large sizes and falls back on unknown size', async () => {
    const largePage = await newSpecPage({
      components: [UaiTableRow],
      html: '<uai-table-row size="large"></uai-table-row>',
    });
    expect(largePage.root.getAttribute('data-size')).toBe('large');

    const fallbackPage = await newSpecPage({
      components: [UaiTableRow],
      html: '<uai-table-row size="huge"></uai-table-row>',
    });
    expect(fallbackPage.root.getAttribute('data-size')).toBe('default');
  });

  it('emits uaiRowClick on row click but ignores clicks on nested checkbox or button', async () => {
    const page = await newSpecPage({
      components: [UaiTableRow],
      html: '<uai-table-row clickable><uai-checkbox id="cb"></uai-checkbox><button id="btn">Ação</button><span id="txt">Texto</span></uai-table-row>',
    });
    const onRowClick = jest.fn();
    page.root.addEventListener('uaiRowClick', onRowClick);

    page.root.querySelector('#cb').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    page.root.querySelector('#btn').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(onRowClick).not.toHaveBeenCalled();

    page.root.querySelector('#txt').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(onRowClick).toHaveBeenCalledTimes(1);
  });
});
