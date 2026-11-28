import { setTagTransformer } from '@stencil/core';
import { newSpecPage, SpecPage } from '@stencil/core/testing';
import { createTagTransformer } from '../../../utils/tag-scope';
import { UaiList } from '../uai-list';
import { UaiListItem } from '../../uai-list-item/uai-list-item';

// Apps such as the Blip Solutions MFE register the components as `<prefix>-uai-*` (see scopeTags), so the list must
// find its child rows under the registered name.
const PREFIX = 'ds-test';
const LIST = `${PREFIX}-uai-list`;
const ITEM = `${PREFIX}-uai-list-item`;

const render = (html: string) => newSpecPage({ components: [UaiList, UaiListItem], html });
const rows = (page: SpecPage) => Array.from(page.root.querySelectorAll(ITEM)) as HTMLUaiListItemElement[];
const clickRow = async (page: SpecPage, item: HTMLUaiListItemElement) => {
  (item.shadowRoot.querySelector('.list-item') as HTMLElement).click();
  await page.waitForChanges();
};

describe('uai-list with scoped tags', () => {
  beforeAll(() => setTagTransformer(createTagTransformer(PREFIX)));
  afterAll(() => setTagTransformer((name) => name));

  it('applies typeList and the listitem role to its child rows and emits the change', async () => {
    const page = await render(`<${LIST} type-list="checkbox">
      <${ITEM} value="01" text="Um"></${ITEM}>
      <${ITEM} value="02" text="Dois"></${ITEM}>
    </${LIST}>`);
    const items = rows(page);
    expect(items.map((item) => item.typeList)).toEqual(['checkbox', 'checkbox']);
    expect(items.map((item) => item.getAttribute('role'))).toEqual(['listitem', 'listitem']);

    const spy = jest.fn();
    page.root.addEventListener('uaiListCheckboxChange', spy);
    await clickRow(page, items[1]);
    expect(spy.mock.calls[0][0].detail.map((row) => row.value)).toEqual(['02']);
  });

  it('selects one radio child and keeps its value', async () => {
    const page = await render(`<${LIST} type-list="radio" value="01">
      <${ITEM} value="01" text="Um"></${ITEM}>
      <${ITEM} value="02" text="Dois"></${ITEM}>
    </${LIST}>`);
    const items = rows(page);
    expect(items.map((item) => item.checked)).toEqual([true, false]);
    await clickRow(page, items[1]);
    expect(page.root.value).toBe('02');
    expect(items.map((item) => item.checked)).toEqual([false, true]);
  });

  it('renders the data rows under the scoped name', async () => {
    const page = await render(`<${LIST} data='[{"value":"01","text":"Um"},{"value":"02","text":"Dois"}]'></${LIST}>`);
    expect(page.root.shadowRoot.querySelectorAll(ITEM).length).toBe(2);
  });
});
