// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5474-1980
// source=src/components/uai-table-cell/uai-table-cell.tsx
// component=UaiTableCell
import figma from 'figma';

const instance = figma.selectedInstance;
const justifyContent = instance.getEnum('justifyContent', { left: 'left', center: 'center', right: 'right' });

// The default content of the slot is a plain text layer, which a slot does not render as code.
const text = instance.findText('cell-text');
const content = text && text.type === 'TEXT' ? text.textContent : instance.getSlot('Content');
const attrs = justifyContent !== 'left' ? ` justifyContent="${justifyContent}"` : '';

export default {
  example: figma.code`<UaiTableCell${attrs}>${content}</UaiTableCell>`,
  imports: ['import { UaiTableCell } from "blip-ds-react/dist/components"'],
  id: 'uai-table-cell',
  metadata: { nestable: true },
};
