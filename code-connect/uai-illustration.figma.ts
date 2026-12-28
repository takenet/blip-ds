// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5718-135
// source=src/components/uai-illustration/uai-illustration.tsx
// component=UaiIllustration
import figma from 'figma';

const instance = figma.selectedInstance;
const type = instance.getEnum('type', {
  default: 'default',
  'empty-states': 'empty-states',
  screens: 'screens',
  spots: 'spots',
  brand: 'brand',
});
const name = instance.getEnum('name', {
  'air-ballon': 'air-ballon',
  'image-not-found': 'image-not-found',
  'broken-image': 'broken-image',
  dashboard: 'dashboard',
  'blip-academy': 'blip-academy-blue-black',
});

const typeAttr = type !== 'default' ? ` type="${type}"` : '';

export default {
  example: figma.code`<UaiIllustration${typeAttr} name="${name}" />`,
  imports: ['import { UaiIllustration } from "blip-ds-react/dist/components"'],
  id: 'uai-illustration',
  metadata: { nestable: true },
};
