// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5198-148
// source=src/components/uai-toast/uai-toast.tsx
// component=UaiToast
import figma from 'figma';

const instance = figma.selectedInstance;
const variant = instance.getEnum('variant', {
  system: 'system',
  info: 'info',
  success: 'success',
  warning: 'warning',
  error: 'error',
});
const showHeading = instance.getBoolean('showHeading');
const heading = instance.getString('heading');
const message = instance.getString('message');
const showAction = instance.getBoolean('showAction');
const actionLabel = instance.getString('actionLabel');
const closable = instance.getBoolean('closable');
const showProgress = instance.getBoolean('showProgress');

const str = (text: string) => JSON.stringify(text);
const attrs = [
  ' open',
  variant !== 'system' ? ` variant="${variant}"` : '',
  showHeading && heading ? ` heading={${str(heading)}}` : '',
  message ? ` message={${str(message)}}` : '',
  showAction && actionLabel ? ` actionLabel={${str(actionLabel)}}` : '',
  !closable ? ' closable={false}' : '',
  showProgress ? ' duration={5000}' : '',
].join('');

export default {
  example: figma.code`<UaiToast${attrs} />`,
  imports: ['import { UaiToast } from "blip-ds-react/dist/components"'],
  id: 'uai-toast',
  metadata: { nestable: false },
};
