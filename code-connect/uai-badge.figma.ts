// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5175-1184
// source=src/components/uai-badge/uai-badge.tsx
// component=UaiBadge
import figma from 'figma';

const instance = figma.selectedInstance;
const color = instance.getEnum('color', {
  danger: 'danger',
  warning: 'warning',
  success: 'success',
  neutral: 'neutral',
});
const type = instance.getEnum('type', {
  number: 'number',
  status: 'status',
  icon: 'icon',
});
const shape = instance.getEnum('shape', {
  circle: 'circle',
  square: 'square',
  triangle: 'triangle',
  'triangle-reverse': 'triangle-reverse',
  polygon: 'polygon',
});
const animation = instance.getBoolean('animation');

const resolveIconName = () => {
  if (type !== 'icon' || !instance.getBoolean('showIcon')) return '';
  const icon = instance.getInstanceSwap('icon');
  if (!icon || icon.type !== 'INSTANCE' || !icon.hasCodeConnect()) {
    throw new Error('Connect the glyph selected in "icon" before using this UaiBadge.');
  }
  const props = icon.executeTemplate().metadata.props;
  if (!props || !props.name) {
    throw new Error('The glyph in "icon" must expose its UAI name.');
  }
  return props.name;
};

const iconName = resolveIconName();
const parsedNumber = Number.parseInt(instance.getString('number') || '', 10);
const numberValue = Number.isNaN(parsedNumber) ? 12 : parsedNumber;

const attrs = [
  color !== 'neutral' ? ` color="${color}"` : '',
  type !== 'number' && shape !== 'circle' ? ` shape="${shape}"` : '',
  type === 'number' ? ` number={${numberValue}}` : '',
  iconName ? ` icon="${iconName}"` : '',
  animation ? ' animation' : '',
].join('');

export default {
  example: figma.code`<UaiBadge${attrs} />`,
  imports: ['import { UaiBadge } from "blip-ds-react/dist/components"'],
  id: 'uai-badge',
  metadata: { nestable: true },
};
