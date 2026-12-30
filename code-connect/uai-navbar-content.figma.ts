// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=2190-9651
// source=src/components/uai-navbar-content/uai-navbar-content.tsx
// component=UaiNavbarContent
import figma from 'figma';

const instance = figma.selectedInstance;
const content = instance.getSlot('Slot');

export default {
  example: figma.code`<UaiNavbarContent>
  ${content}
</UaiNavbarContent>`,
  imports: ['import { UaiNavbarContent } from "blip-ds-react/dist/components"'],
  id: 'uai-navbar-content',
  metadata: { nestable: true },
};
