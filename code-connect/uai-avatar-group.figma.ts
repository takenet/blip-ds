// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5217-74
// source=src/components/uai-avatar-group/uai-avatar-group.tsx
// component=UaiAvatarGroup
import figma from 'figma';

const instance = figma.selectedInstance;
const size = instance.getEnum('size', {
  micro: 'micro',
  'extra-small': 'extra-small',
  small: 'small',
  standard: 'standard',
  large: 'large',
  'extra-large': 'extra-large',
});

const sizeAttr = size !== 'standard' ? ` size="${size}"` : '';

export default {
  example: figma.code`<UaiAvatarGroup${sizeAttr} users={[{ name: "Ana Silva" }, { name: "Bruno Costa" }, { name: "Carla Dias" }, { name: "Diego Lima" }, { name: "Elena Souza" }, { name: "Fábio Rocha" }]} />`,
  imports: ['import { UaiAvatarGroup } from "blip-ds-react/dist/components"'],
  id: 'uai-avatar-group',
  metadata: { nestable: true },
};
