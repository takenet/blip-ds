// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5474-1970
// source=src/components/uai-table-th/uai-table-th.tsx
// component=UaiTableTh
import figma from 'figma';

const instance = figma.selectedInstance;
const sortable = instance.getEnum('sortable', { false: false, true: true });
const sortDirection = instance.getEnum('sortDirection', {
  none: 'none',
  ascending: 'ascending',
  descending: 'descending',
});
const justifyContent = instance.getEnum('justifyContent', { left: 'left', center: 'center', right: 'right' });

// The default content of the slot is a plain text layer, which a slot does not render as code.
const title = instance.findText('title');
const content = title && title.type === 'TEXT' ? title.textContent : instance.getSlot('Content');
const attrs = [
  sortable ? ' sortable' : '',
  sortable && sortDirection !== 'none' ? ` sortDirection="${sortDirection}"` : '',
  justifyContent !== 'left' ? ` justifyContent="${justifyContent}"` : '',
].join('');

export default {
  example: figma.code`<UaiTableTh${attrs}>${content}</UaiTableTh>`,
  imports: ['import { UaiTableTh } from "blip-ds-react/dist/components"'],
  id: 'uai-table-th',
  metadata: { nestable: true },
};
