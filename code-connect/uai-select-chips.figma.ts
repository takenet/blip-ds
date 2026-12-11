// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=2417-4755
// source=src/components/uai-select-chips/uai-select-chips.tsx
// component=UaiSelectChips
import figma from 'figma';

const instance = figma.selectedInstance;
const feedback = instance.getEnum('feedback', {
  default: 'default',
  error: 'error',
  success: 'success',
});
const state = instance.getEnum('state', {
  empty: 'empty',
  filled: 'filled',
  open: 'open',
  disabled: 'disabled',
});
const label = instance.getString('label') || 'Label';
const placeholder = instance.getString('placeholder') || 'Selecione';
const helperMessage = instance.getString('helperMessage');
const errorMessage = instance.getString('errorMessage');
const successMessage = instance.getString('successMessage');

const str = (value: string) => JSON.stringify(value);
const messageAttr =
  feedback === 'error' && errorMessage
    ? ` errorMessage={${str(errorMessage)}}`
    : feedback === 'success' && successMessage
      ? ` successMessage={${str(successMessage)}}`
      : helperMessage
        ? ` helperMessage={${str(helperMessage)}}`
        : '';

const attrs = [
  ` label={${str(label)}}`,
  ` placeholder={${str(placeholder)}}`,
  state !== 'empty' ? ' chips={["Opção 1", "Opção 2"]}' : '',
  feedback === 'error' ? ' danger' : '',
  feedback === 'success' ? ' success' : '',
  messageAttr,
  state === 'disabled' ? ' disabled' : '',
  ' options={[{ value: "1", label: "Opção 1" }, { value: "2", label: "Opção 2" }]}',
].join('');

export default {
  example: figma.code`<UaiSelectChips${attrs} />`,
  imports: ['import { UaiSelectChips } from "blip-ds-react/dist/components"'],
  id: 'uai-select-chips',
  metadata: { nestable: true },
};
