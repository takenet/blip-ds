// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5474-2051
// source=src/components/uai-table-row/uai-table-row.tsx
// component=UaiTableRow
import figma from 'figma';

const instance = figma.selectedInstance;
const variant = instance.getEnum('variant', { row: 'row', bar: 'bar' });
const clickable = instance.getEnum('clickable', { false: false, true: true });
const content = instance.getSlot('Content');

// state (default, hover) is a CSS state, so it has no prop.
const attrs = [variant !== 'row' ? ` variant="${variant}"` : '', clickable ? ' clickable' : ''].join('');

export default {
  example: figma.code`<UaiTableRow${attrs}>
  ${content}
</UaiTableRow>`,
  imports: ['import { UaiTableRow } from "blip-ds-react/dist/components"'],
  id: 'uai-table-row',
  metadata: { nestable: true },
};
