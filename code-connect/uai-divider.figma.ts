// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5226-15
// source=src/components/uai-divider/uai-divider.tsx
// component=UaiDivider
import figma from 'figma';

const instance = figma.selectedInstance;
const orientation = instance.getEnum('orientation', {
  horizontal: 'horizontal',
  vertical: 'vertical',
});
const styleType = instance.getEnum('styleType', {
  solid: 'solid',
  dashed: 'dashed',
  dotted: 'dotted',
});

const attrs = [
  orientation !== 'horizontal' ? ` orientation="${orientation}"` : '',
  styleType !== 'solid' ? ` styleType="${styleType}"` : '',
].join('');

export default {
  example: figma.code`<UaiDivider${attrs} />`,
  imports: ['import { UaiDivider } from "blip-ds-react/dist/components"'],
  id: 'uai-divider',
  metadata: { nestable: true },
};
