// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5648-1234
// source=src/components/uai-upload/uai-upload.tsx
// component=UaiUpload
import figma from 'figma';

const instance = figma.selectedInstance;
const listLayout = instance.getEnum('listLayout', { list: 'list', image: 'image' });
const disabled = instance.getEnum('disabled', { false: false, true: true });
const multiple = instance.getBoolean('multiple');
const showListPreview = instance.getBoolean('showListPreview');

// hasFiles only simulates a selection in Figma. uploadedText holds the whole counter ("5 arquivos"), while the prop is
// just the word after the number, so neither is mapped. The title and subtitle belong to a private nested instance.
const attrs = [
  multiple ? ' multiple' : '',
  listLayout !== 'list' ? ` listLayout="${listLayout}"` : '',
  !showListPreview ? ' showListPreview={false}' : '',
  disabled ? ' disabled' : '',
].join('');

export default {
  example: figma.code`<UaiUpload name="files" titleName="Enviar arquivos"${attrs} />`,
  imports: ['import { UaiUpload } from "blip-ds-react/dist/components"'],
  id: 'uai-upload',
  metadata: { nestable: true },
};
