// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5720-190
// source=src/components/uai-image/uai-image.tsx
// component=UaiImage
import figma from 'figma';

const instance = figma.selectedInstance;
const state = instance.getEnum('state', {
  default: 'default',
  loading: 'loading',
  empty: 'empty',
  error: 'error',
});

const srcAttr = state === 'empty' ? '' : ' src="https://example.com/image.png"';

export default {
  example: figma.code`<UaiImage${srcAttr} alt="Image preview" width="280px" height="180px" />`,
  imports: ['import { UaiImage } from "blip-ds-react/dist/components"'],
  id: 'uai-image',
  metadata: { nestable: true },
};
