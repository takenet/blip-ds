// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5201-3178
// source=src/components/uai-textarea-chat/uai-textarea-chat.tsx
// component=UaiTextareaChat
import figma from 'figma';

const instance = figma.selectedInstance;
const feedback = instance.getEnum('feedback', {
  default: 'default',
  error: 'error',
});
const state = instance.getEnum('state', {
  default: 'default',
  hover: 'hover',
  focus: 'focus',
  filled: 'filled',
  disabled: 'disabled',
});
const showLabel = instance.getBoolean('showLabel');
const label = instance.getString('label');
const value = instance.getString('value');
const showMessage = instance.getBoolean('showMessage');
const message = instance.getString('message');
const showSend = instance.getBoolean('showSend');

const str = (text: string) => JSON.stringify(text);
const isError = feedback === 'error';
const attrs = [
  showLabel && label ? ` label={${str(label)}}` : '',
  state === 'filled' && value ? ` value={${str(value)}}` : '',
  isError ? ' danger' : '',
  showMessage && message ? (isError ? ` errorMessage={${str(message)}}` : ` helperMessage={${str(message)}}`) : '',
  state === 'disabled' ? ' disabled' : '',
  !showSend ? ' showSend={false}' : '',
].join('');

export default {
  example: figma.code`<UaiTextareaChat${attrs} />`,
  imports: ['import { UaiTextareaChat } from "blip-ds-react/dist/components"'],
  id: 'uai-textarea-chat',
  metadata: { nestable: true },
};
