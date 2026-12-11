// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5023-4686
// source=src/components/uai-banner/uai-banner.tsx
// component=UaiBanner
import figma from 'figma';

const instance = figma.selectedInstance;
const variant = instance.getEnum('variant', {
  system: 'system',
  info: 'info',
  success: 'success',
  warning: 'warning',
  error: 'error',
});
const context = instance.getEnum('context', {
  inside: 'inside',
  outside: 'outside',
});
const buttonClose = instance.getBoolean('buttonClose');
const showHeading = instance.getBoolean('showHeading');
const heading = instance.getString('heading');
const message = instance.getString('message') || 'Mensagem curta de notificação para o usuário.';
const showLink = instance.getBoolean('showLink');
const link = instance.getString('link') || 'Saiba mais';

const str = (value: string) => JSON.stringify(value);
const attrs = [
  variant !== 'system' ? ` variant="${variant}"` : '',
  context !== 'outside' ? ` context="${context}"` : '',
  buttonClose ? ' buttonClose="true"' : '',
  showHeading && heading ? ` heading={${str(heading)}}` : '',
].join('');

const linkSnippet = showLink ? ` <a href="#">${link}</a>` : '';

export default {
  example: figma.code`<UaiBanner${attrs}>${message}${linkSnippet}</UaiBanner>`,
  imports: ['import { UaiBanner } from "blip-ds-react/dist/components"'],
  id: 'uai-banner',
  metadata: { nestable: true },
};
