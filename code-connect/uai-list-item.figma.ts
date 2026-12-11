// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=4754-216
// source=src/components/uai-list-item/uai-list-item.tsx
// component=UaiListItem
import figma from 'figma';

const instance = figma.selectedInstance;
const typeList = instance.getEnum('typeList', {
  default: 'default',
  checkbox: 'checkbox',
  radio: 'radio',
  switch: 'switch',
});
const clickable = instance.getEnum('clickable', { false: false, true: true });
const size = instance.getEnum('size', { tall: 'tall', standard: 'standard', short: 'short' });
const state = instance.getEnum('state', {
  default: 'default',
  active: 'active',
  hover: 'hover',
  pressed: 'pressed',
});
const checked = instance.getEnum('checked', { false: false, true: true });
const borderRadius = instance.getEnum('borderRadius', { false: false, true: true });
const text = instance.getString('text') || 'Item da lista';
const showSecondaryText = instance.getBoolean('showSecondaryText');
const secondaryText = instance.getString('secondaryText');
const showAvatar = instance.getBoolean('avatar');
const showIcon = instance.getBoolean('icon');
const showChips = instance.getBoolean('chips');

const resolveIconName = () => {
  if (!showIcon) return '';
  const swap = instance.getInstanceSwap('leadingIcon');
  if (swap && swap.type === 'INSTANCE' && swap.hasCodeConnect()) {
    const props = swap.executeTemplate().metadata.props;
    if (props && props.name) return props.name;
  }
  return 'info';
};

const str = (value: string) => JSON.stringify(value);
const iconName = resolveIconName();
const attrs = [
  ` text={${str(text)}}`,
  showSecondaryText && secondaryText ? ` secondaryText={${str(secondaryText)}}` : '',
  typeList !== 'default' ? ` typeList="${typeList}"` : '',
  size !== 'standard' ? ` size="${size}"` : '',
  clickable ? ' clickable' : '',
  state === 'active' ? ' active' : '',
  checked ? ' checked' : '',
  borderRadius ? ' borderRadius' : '',
  showAvatar ? ' avatarName="Ana Silva"' : '',
  iconName ? ` icon="${iconName}"` : '',
  showChips ? ' chips={["Tag"]}' : '',
].join('');

export default {
  example: figma.code`<UaiListItem${attrs} />`,
  imports: ['import { UaiListItem } from "blip-ds-react/dist/components"'],
  id: 'uai-list-item',
  metadata: { nestable: true },
};
