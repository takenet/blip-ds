// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5254-310
// source=src/components/uai-slider/uai-slider.tsx
// component=UaiSlider
import figma from 'figma';

const instance = figma.selectedInstance;
const type = instance.getEnum('type', {
  fill: 'fill',
  range: 'range',
  'no-linear': 'no-linear',
});
const state = instance.getEnum('state', {
  default: 'default',
  hover: 'hover',
  focus: 'focus',
  disabled: 'disabled',
});
const markers = instance.getBoolean('markers');
const label = instance.getBoolean('label');
const showTooltip = instance.getBoolean('showTooltip');
const showHeader = instance.getBoolean('showHeader');
const headerLabel = instance.getString('headerLabel');
const valueText = instance.getString('valueText');

const str = (value: string) => JSON.stringify(value);

const attrs = [
  type && type !== 'fill' ? ` type={${str(type)}}` : '',
  type === 'range' ? ' value={[20, 80]}' : ' value={50}',
  markers ? ' markers' : '',
  label ? ' label' : '',
  showTooltip ? ' showTooltip' : '',
  showHeader ? ' showHeader' : '',
  showHeader && headerLabel ? ` headerLabel={${str(headerLabel)}}` : '',
  showHeader && valueText ? ` valueText={${str(valueText)}}` : '',
  state === 'disabled' ? ' disabled' : '',
].join('');

export default {
  example: figma.code`<UaiSlider${attrs} />`,
  imports: ['import { UaiSlider } from "blip-ds-react/dist/components"'],
  id: 'uai-slider',
  metadata: { nestable: true },
};
