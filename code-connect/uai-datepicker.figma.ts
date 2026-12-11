// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=2417-5044
// source=src/components/uai-datepicker/uai-datepicker.tsx
// component=UaiDatepicker
import figma from 'figma';

const instance = figma.selectedInstance;
const feedback = instance.getEnum('feedback', {
  default: 'default',
  error: 'error',
  success: 'success',
});
const state = instance.getEnum('state', {
  empty: 'empty',
  selected: 'selected',
  open: 'open',
  disabled: 'disabled',
});
const label = instance.getString('label') || 'Período';
const helperMessage = instance.getString('helperMessage');
const errorMessage = instance.getString('errorMessage');

const str = (value: string) => JSON.stringify(value);
const attrs = [
  ' typeOfDate="period"',
  ` label={${str(label)}}`,
  feedback === 'error' ? ' danger' : '',
  feedback === 'error' && errorMessage
    ? ` errorMessage={${str(errorMessage)}}`
    : helperMessage
      ? ` helperMessage={${str(helperMessage)}}`
      : '',
  state === 'disabled' ? ' disabled' : '',
].join('');

export default {
  example: figma.code`<UaiDatepicker${attrs} />`,
  imports: ['import { UaiDatepicker } from "blip-ds-react/dist/components"'],
  id: 'uai-datepicker',
  metadata: { nestable: true },
};
