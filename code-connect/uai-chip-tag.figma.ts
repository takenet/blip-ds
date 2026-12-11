// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=4965-233
// source=src/components/uai-chip-tag/uai-chip-tag.tsx
// component=UaiChipTag
import figma from 'figma';

const instance = figma.selectedInstance;
const color = instance.getEnum('color', {
  system: 'system',
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  disabled: 'disabled',
});
const variant = instance.getEnum('variant', {
  filled: 'filled',
  outline: 'outline',
});
const size = instance.getEnum('size', {
  sm: 'sm',
  md: 'md',
});
const showIcon = instance.getBoolean('showIcon');
const label = instance.getString('label') || 'Tag';

const attrs = [
  color !== 'system' ? ` color="${color}"` : '',
  variant !== 'filled' ? ` variant="${variant}"` : '',
  size !== 'sm' ? ` size="${size}"` : '',
  showIcon ? ' icon="info"' : '',
].join('');

export default {
  example: figma.code`<UaiChipTag${attrs}>{${JSON.stringify(label)}}</UaiChipTag>`,
  imports: ['import { UaiChipTag } from "blip-ds-react/dist/components"'],
  id: 'uai-chip-tag',
  metadata: { nestable: true },
};
