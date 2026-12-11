// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=2294-1457
// source=src/components/uai-select/uai-select.tsx
// component=UaiSelect
import figma from 'figma';

const instance = figma.selectedInstance;
const feedback = instance.getEnum('feedback', {
  default: 'default',
  error: 'error',
  success: 'success',
});
const state = instance.getEnum('state', {
  default: 'default',
  filled: 'filled',
  hover: 'hover',
  focus: 'focus',
  disabled: 'disabled',
  readonly: 'readonly',
});
const showMessage = instance.getBoolean('showMessage');
const helperMessage = instance.getString('helperMessage');
const errorMessage = instance.getString('errorMessage');
const successMessage = instance.getString('successMessage');

const str = (value: string) => JSON.stringify(value);
const messageAttr = !showMessage
  ? ''
  : feedback === 'error' && errorMessage
    ? ` errorMessage={${str(errorMessage)}}`
    : feedback === 'success' && successMessage
      ? ` successMessage={${str(successMessage)}}`
      : helperMessage
        ? ` helperMessage={${str(helperMessage)}}`
        : '';

const attrs = [
  ' label="Label"',
  ' placeholder="Selecione"',
  state === 'filled' ? ' value="option-1"' : '',
  feedback === 'error' ? ' danger' : '',
  feedback === 'success' ? ' success' : '',
  messageAttr,
  state === 'disabled' ? ' disabled' : '',
  ' options={[{ value: "option-1", label: "Opção 1" }, { value: "option-2", label: "Opção 2" }]}',
].join('');

export default {
  example: figma.code`<UaiSelect${attrs} />`,
  imports: ['import { UaiSelect } from "blip-ds-react/dist/components"'],
  id: 'uai-select',
  metadata: { nestable: true },
};
