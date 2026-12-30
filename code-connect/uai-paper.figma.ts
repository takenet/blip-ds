// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5445-88
// source=src/components/uai-paper/uai-paper.tsx
// component=UaiPaper
import figma from 'figma';

const instance = figma.selectedInstance;
const bgColor = instance.getEnum('bgColor', {
  'surface-0': 'surface-0',
  'surface-1': 'surface-1',
  'surface-2': 'surface-2',
  'surface-3': 'surface-3',
  'surface-4': 'surface-4',
});
const elevation = instance.getEnum('elevation', {
  none: 'none',
  static: 'static',
  primary: 'primary',
  secondary: 'secondary',
});
const border = instance.getEnum('border', { false: false, true: true });
const content = instance.getSlot('Content');

const attrs = [
  bgColor !== 'surface-1' ? ` bgColor="${bgColor}"` : '',
  elevation !== 'static' ? ` elevation="${elevation}"` : '',
  border ? ' border' : '',
].join('');

export default {
  example: figma.code`<UaiPaper${attrs}>
  ${content}
</UaiPaper>`,
  imports: ['import { UaiPaper } from "blip-ds-react/dist/components"'],
  id: 'uai-paper',
  metadata: { nestable: true },
};
