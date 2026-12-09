// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=4966-4452
// source=src/components/uai-dialog/uai-dialog.tsx
// component=UaiDialog
import figma from 'figma';

const instance = figma.selectedInstance;
const variant = instance.getEnum('variant', {
  system: 'system',
  info: 'info',
  success: 'success',
  warning: 'warning',
  error: 'error',
});
const heading = instance.getString('heading') || 'Título de 1 linha';
const message =
  instance.getString('message') ||
  'Descrição com no máximo 3 linhas, trazendo uma continuação do título, evitando repetições.';
const showSecondaryAction = instance.getBoolean('showSecondaryAction');

const str = (value: string) => JSON.stringify(value);
const attrs = [
  ' open',
  variant !== 'system' ? ` variant="${variant}"` : '',
  ` heading={${str(heading)}}`,
  ` message={${str(message)}}`,
].join('');

const secondaryLine = showSecondaryAction
  ? '\n  <UaiButton slot="actions" variant="outline">Voltar</UaiButton>'
  : '';

export default {
  example: figma.code`<UaiDialog${attrs}>${secondaryLine}
  <UaiButton slot="actions">Entendi</UaiButton>
</UaiDialog>`,
  imports: ['import { UaiButton, UaiDialog } from "blip-ds-react/dist/components"'],
  id: 'uai-dialog',
  metadata: { nestable: false },
};
