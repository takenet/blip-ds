// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5474-2529
// source=src/components/uai-table/uai-table.tsx
// component=UaiTable
import figma from 'figma';

const instance = figma.selectedInstance;
// The Header slot already holds the bulk actions row (variant="bar") when showBulkBar is on.
const header = instance.getSlot('Header');
const body = instance.getSlot('Body');

export default {
  example: figma.code`<UaiTable label="Tabela">
  <UaiTableHeader>
    ${header}
  </UaiTableHeader>
  <UaiTableBody>
    ${body}
  </UaiTableBody>
</UaiTable>`,
  imports: ['import { UaiTable, UaiTableBody, UaiTableHeader } from "blip-ds-react/dist/components"'],
  id: 'uai-table',
  metadata: { nestable: false },
};
