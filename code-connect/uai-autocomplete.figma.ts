// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=2415-4702
// source=src/components/uai-autocomplete/uai-autocomplete.tsx
// component=UaiAutocomplete
import figma from 'figma';

const instance = figma.selectedInstance;
const feedback = instance.getEnum('feedback', {
  default: 'default',
  error: 'error',
  success: 'success',
});
const selection = instance.getEnum('selection', {
  single: 'single',
  multiple: 'multiple',
});
const state = instance.getEnum('state', {
  closed: 'closed',
  open: 'open',
  empty: 'empty',
  loading: 'loading',
  disabled: 'disabled',
});
const label = instance.getString('label') || 'Label';
const selectionTitle = instance.getString('selectionTitle');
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
  selection !== 'single' ? ` selectionType="${selection}"` : '',
  selection === 'multiple' && selectionTitle ? ` selectionTitle={${str(selectionTitle)}}` : '',
  feedback === 'error' ? ' danger' : '',
  feedback === 'success' ? ' success' : '',
  messageAttr,
  state === 'loading' ? ' loading' : '',
  state === 'disabled' ? ' disabled' : '',
  ' options={[{ value: "1", label: "Opção 1" }, { value: "2", label: "Opção 2" }]}',
].join('');

export default {
  example: figma.code`<UaiAutocomplete${attrs} />`,
  imports: ['import { UaiAutocomplete } from "blip-ds-react/dist/components"'],
  id: 'uai-autocomplete',
  metadata: { nestable: true },
};
