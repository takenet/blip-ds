// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=2190-9645
// source=src/components/uai-navbar/uai-navbar.tsx
// component=UaiNavbar
import figma from 'figma';

const instance = figma.selectedInstance;
const orientation = instance.getEnum('orientation', { horizontal: 'horizontal' });
const justifyContent = instance.getEnum('justifyContent', {
  'space-between': 'space-between',
  'flex-start': 'flex-start',
  center: 'center',
  'flex-end': 'flex-end',
  'space-around': 'space-around',
  'space-evenly': 'space-evenly',
});
const content = instance.getSlot('Slot');

// In code the default orientation is vertical, so the horizontal one is always written.
const attrs = [
  ` orientation="${orientation}"`,
  justifyContent !== 'space-between' ? ` justifyContent="${justifyContent}"` : '',
].join('');

export default {
  example: figma.code`<UaiNavbar${attrs}>
  ${content}
</UaiNavbar>`,
  imports: ['import { UaiNavbar } from "blip-ds-react/dist/components"'],
  id: 'uai-navbar',
  metadata: { nestable: true },
};
