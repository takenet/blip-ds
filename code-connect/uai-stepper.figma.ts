// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5121-318
// source=src/components/uai-stepper/uai-stepper.tsx
// component=UaiStepper
import figma from 'figma';

const instance = figma.selectedInstance;
const orientation = instance.getEnum('orientation', {
  horizontal: 'horizontal',
  vertical: 'vertical',
});
const size = instance.getEnum('size', {
  standard: 'standard',
  short: 'short',
});

const attrs = [
  orientation !== 'horizontal' ? ` orientation="${orientation}"` : '',
  size !== 'standard' ? ` size="${size}"` : '',
].join('');

const stepLines =
  size === 'short'
    ? [
        '  <UaiStep completed heading="Dados iniciais" />',
        '  <UaiStep active heading="Configuração" />',
        '  <UaiStep heading="Revisão e publicação" />',
      ].join('\n')
    : [
        '  <UaiStep completed heading="Dados iniciais" description="Informe nome e canal de atendimento." />',
        '  <UaiStep active heading="Configuração" description="Defina regras de roteamento e horários." />',
        '  <UaiStep heading="Revisão e publicação" description="Confira os dados antes de ativar." />',
      ].join('\n');

export default {
  example: figma.code`<UaiStepper${attrs}>\n${stepLines}\n</UaiStepper>`,
  imports: ['import { UaiStep, UaiStepper } from "blip-ds-react/dist/components"'],
  id: 'uai-stepper',
  metadata: { nestable: true },
};
