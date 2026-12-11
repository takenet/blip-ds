// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=4969-766
// source=src/components/uai-pagination/uai-pagination.tsx
// component=UaiPagination
import figma from 'figma';

const instance = figma.selectedInstance;
const pageValue = Number.parseInt(instance.getString('page') || '', 10);
const pageSizeValue = Number.parseInt(instance.getString('pageSize') || '', 10);
const showItemsPerPage = instance.getBoolean('showItemsPerPage');
const pageCounter = instance.getBoolean('pageCounter');

const page = Number.isNaN(pageValue) ? 1 : pageValue;
const pageSize = Number.isNaN(pageSizeValue) ? 10 : pageSizeValue;

const attrs = [
  page !== 1 ? ` page={${page}}` : '',
  ' pages={5}',
  showItemsPerPage ? ` total={50} pageSize={${pageSize}} pageSizeOptions={[10, 20, 50]}` : '',
  pageCounter ? ' pageCounter' : '',
].join('');

export default {
  example: figma.code`<UaiPagination${attrs} />`,
  imports: ['import { UaiPagination } from "blip-ds-react/dist/components"'],
  id: 'uai-pagination',
  metadata: { nestable: true },
};
