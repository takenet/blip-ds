// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=4941-5417
// source=src/components/uai-table/uai-table.tsx
// component=UaiTable
import figma from 'figma';

const instance = figma.selectedInstance;
const size = instance.getEnum('size', {
  default: 'default',
  large: 'large',
});
const showPagination = instance.getBoolean('showPagination');

const sizeAttr = size !== 'default' ? ` size="${size}"` : '';
const tableMarkup = `<UaiTable${sizeAttr}>
  <UaiTableHeader>
    <UaiTableRow>
      <UaiTableTh>Nome</UaiTableTh>
      <UaiTableTh>Status</UaiTableTh>
    </UaiTableRow>
  </UaiTableHeader>
  <UaiTableBody>
    <UaiTableRow>
      <UaiTableCell>Bot Principal</UaiTableCell>
      <UaiTableCell>Ativo</UaiTableCell>
    </UaiTableRow>
  </UaiTableBody>
</UaiTable>`;

export default {
  example: showPagination
    ? figma.code`<>\n${tableMarkup}\n  <UaiPagination page={1} pages={5} total={50} pageSize={10} />\n</>`
    : figma.code`${tableMarkup}`,
  imports: [
    showPagination
      ? 'import { UaiPagination, UaiTable, UaiTableBody, UaiTableCell, UaiTableHeader, UaiTableRow, UaiTableTh } from "blip-ds-react/dist/components"'
      : 'import { UaiTable, UaiTableBody, UaiTableCell, UaiTableHeader, UaiTableRow, UaiTableTh } from "blip-ds-react/dist/components"',
  ],
  id: 'uai-table',
  metadata: { nestable: false },
};
