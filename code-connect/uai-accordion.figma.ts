// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=4777-729
// source=src/components/uai-accordion/uai-accordion.tsx
// component=UaiAccordion
import figma from 'figma';

const instance = figma.selectedInstance;
const size = instance.getEnum('size', { standard: 'standard', short: 'short' });
const open = instance.getEnum('open', { false: false, true: true });
const leading = instance.getEnum('leading', { none: 'none', icon: 'icon', avatar: 'avatar' });
const divisor = instance.getBoolean('divisor');
const title = instance.getString('accordionTitle') || 'Título do accordion';
const bodyText = instance.getString('bodySlotText') || 'Conteúdo do accordion.';

const resolveIconName = () => {
  if (leading !== 'icon') return '';
  const swap = instance.getInstanceSwap('icon');
  if (swap && swap.type === 'INSTANCE' && swap.hasCodeConnect()) {
    const props = swap.executeTemplate().metadata.props;
    if (props && props.name) return props.name;
  }
  return 'info';
};

const str = (value: string) => JSON.stringify(value);
const accordionAttrs = [open ? ' startOpen' : '', !divisor ? ' divisor={false}' : ''].join('');
const iconName = resolveIconName();
const headerAttrs = [
  ` accordionTitle={${str(title)}}`,
  size !== 'standard' ? ` size="${size}"` : '',
  leading === 'icon' ? ` icon="${iconName}"` : '',
  leading === 'avatar' ? ' avatarName="Ana Silva"' : '',
].join('');
const bodyAttrs = size !== 'standard' ? ` size="${size}"` : '';

export default {
  example: figma.code`<UaiAccordion${accordionAttrs}>
  <UaiAccordionHeader${headerAttrs} />
  <UaiAccordionBody${bodyAttrs}>${bodyText}</UaiAccordionBody>
</UaiAccordion>`,
  imports: ['import { UaiAccordion, UaiAccordionBody, UaiAccordionHeader } from "blip-ds-react/dist/components"'],
  id: 'uai-accordion',
  metadata: { nestable: true },
};
