// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=4748-32
// source=src/components/uai-skeleton/uai-skeleton.tsx
// component=UaiSkeleton
import figma from 'figma';

const instance = figma.selectedInstance;
const shape = instance.getEnum('shape', {
  square: 'square',
  circle: 'circle',
});

const shapeAttr = shape !== 'square' ? ` shape="${shape}"` : '';

export default {
  example: figma.code`<UaiSkeleton${shapeAttr} width="100%" height="40px" />`,
  imports: ['import { UaiSkeleton } from "blip-ds-react/dist/components"'],
  id: 'uai-skeleton',
  metadata: { nestable: true },
};
