// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5645-169
// source=src/components/uai-spinner/uai-spinner.tsx
// component=UaiSpinner
import figma from 'figma';

const instance = figma.selectedInstance;
const size = instance.getEnum('size', {
  standard: 'standard',
  small: 'small',
  'extra-small': 'extra-small',
});
const shape = instance.getEnum('shape', { lines: 'lines', ring: 'ring' });

// The color is set in a private nested instance, so it is not mapped: the example keeps the default, main. Without a
// label the component announces "Carregando".
const attrs = [size !== 'standard' ? ` size="${size}"` : '', shape !== 'lines' ? ` shape="${shape}"` : ''].join('');

export default {
  example: figma.code`<UaiSpinner${attrs} />`,
  imports: ['import { UaiSpinner } from "blip-ds-react/dist/components"'],
  id: 'uai-spinner',
  metadata: { nestable: true },
};
