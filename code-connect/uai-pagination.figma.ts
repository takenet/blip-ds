// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5478-1246
// source=src/components/uai-pagination/uai-pagination.tsx
// component=UaiPagination
import figma from 'figma';

const instance = figma.selectedInstance;
// Same numbers as the variants in Figma: 104 items in 11 pages, or 4 items in a single page.
const { page, pages, total } = instance.getEnum('state', {
  first: { page: 1, pages: 11, total: 104 },
  middle: { page: 5, pages: 11, total: 104 },
  last: { page: 11, pages: 11, total: 104 },
  single: { page: 1, pages: 1, total: 4 },
});
const showPageSize = instance.getEnum('showPageSize', { true: true, false: false });
const pageCounter = instance.getBoolean('pageCounter');

const attrs = [
  page !== 1 ? ` page={${page}}` : '',
  ` pages={${pages}}`,
  showPageSize ? ` total={${total}} pageSize={10} pageSizeOptions={[10, 20, 50]}` : '',
  pageCounter ? ' pageCounter' : '',
].join('');

export default {
  example: figma.code`<UaiPagination${attrs} />`,
  imports: ['import { UaiPagination } from "blip-ds-react/dist/components"'],
  id: 'uai-pagination',
  metadata: { nestable: true },
};
