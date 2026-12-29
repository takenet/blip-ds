// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=4966-4587
// source=src/components/uai-modal/uai-modal.tsx
// component=UaiModal
import figma from 'figma';

const instance = figma.selectedInstance;
const size = instance.getEnum('size', { fixed: 'fixed', dynamic: 'dynamic' });
const heading = instance.getString('heading') || 'Título do modal';
const closeButton = instance.getBoolean('closeButton');
const showHeader = instance.getBoolean('showHeader');
const showFooter = instance.getBoolean('showFooter');
const content = instance.getSlot('Content');

const str = (value: string) => JSON.stringify(value);
// Without the header there is no visible title, so the text becomes the accessible name.
const attrs = [
  ' open',
  size !== 'fixed' ? ` size="${size}"` : '',
  showHeader ? ` heading={${str(heading)}}` : ` label={${str(heading)}}`,
  !showHeader || !closeButton ? ' closeButton={false}' : '',
].join('');
const footer = showFooter
  ? `
  <UaiModalAction slot="footer">
    <UaiButton variant="outline">Cancelar</UaiButton>
    <UaiButton>Salvar</UaiButton>
  </UaiModalAction>`
  : '';
const components = showFooter ? 'UaiButton, UaiModal, UaiModalAction' : 'UaiModal';

export default {
  example: figma.code`<UaiModal${attrs}>
  ${content}${footer}
</UaiModal>`,
  imports: [`import { ${components} } from "blip-ds-react/dist/components"`],
  id: 'uai-modal',
  metadata: { nestable: false },
};
