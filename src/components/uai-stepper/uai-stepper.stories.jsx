import React, { useState } from 'react';
import {
  UaiButton,
  UaiInput,
  UaiPaper,
  UaiStep,
  UaiStepper,
  UaiThemeProvider,
} from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-stepper.mdx';

const COPY = {
  en: {
    step1Heading: 'Initial details',
    step1Desc: 'Provide the name and support channel.',
    step2Heading: 'Configuration',
    step2Desc: 'Define routing rules and business hours.',
    step3Heading: 'Review and publish',
    step3Desc: 'Check the details before activating.',
    doneHeading: 'Done',
    doneDesc: 'All set.',
    completedHeading: 'Completed',
    completedDesc: 'Step finished.',
    activeHeading: 'Active',
    activeDesc: 'Step in progress.',
    pendingHeading: 'Pending',
    pendingDesc: 'Step not started yet.',
    disabledHeading: 'Disabled',
    disabledDesc: 'Step unavailable.',
    stepPrefix: 'Step:',
    finished: 'Completed!',
    back: 'Back',
    finish: 'Finish',
    nextStep: 'Next step',
  },
  'pt-BR': {
    step1Heading: 'Dados iniciais',
    step1Desc: 'Informe nome e canal de atendimento.',
    step2Heading: 'Configuração',
    step2Desc: 'Defina regras de roteamento e horários.',
    step3Heading: 'Revisão e publicação',
    step3Desc: 'Confira os dados antes de ativar.',
    doneHeading: 'Concluído',
    doneDesc: 'Tudo pronto.',
    completedHeading: 'Concluída',
    completedDesc: 'Etapa finalizada.',
    activeHeading: 'Ativa',
    activeDesc: 'Etapa em andamento.',
    pendingHeading: 'Pendente',
    pendingDesc: 'Etapa ainda não iniciada.',
    disabledHeading: 'Desabilitada',
    disabledDesc: 'Etapa indisponível.',
    stepPrefix: 'Etapa:',
    finished: 'Concluído!',
    back: 'Voltar',
    finish: 'Concluir',
    nextStep: 'Próxima etapa',
  },
  es: {
    step1Heading: 'Datos iniciales',
    step1Desc: 'Indica el nombre y el canal de atención.',
    step2Heading: 'Configuración',
    step2Desc: 'Define reglas de enrutamiento y horarios.',
    step3Heading: 'Revisión y publicación',
    step3Desc: 'Revisa los datos antes de activar.',
    doneHeading: 'Completado',
    doneDesc: 'Todo listo.',
    completedHeading: 'Completada',
    completedDesc: 'Paso finalizado.',
    activeHeading: 'Activa',
    activeDesc: 'Paso en curso.',
    pendingHeading: 'Pendiente',
    pendingDesc: 'Paso aún no iniciado.',
    disabledHeading: 'Deshabilitada',
    disabledDesc: 'Paso no disponible.',
    stepPrefix: 'Paso:',
    finished: '¡Completado!',
    back: 'Volver',
    finish: 'Finalizar',
    nextStep: 'Siguiente paso',
  },
};

const getSteps = (t) => [
  { heading: t('step1Heading'), description: t('step1Desc') },
  { heading: t('step2Heading'), description: t('step2Desc') },
  { heading: t('step3Heading'), description: t('step3Desc') },
];

export default {
  id: 'uai-components-stepper',
  title: 'Components/Navigation/Stepper',
  component: UaiStepper,
  subcomponents: { UaiStep },
  tags: ['autodocs'],
  parameters: { docs: { page: DocumentationTemplate } },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div style={{ maxWidth: 'calc(var(--uai-sizing-5xl) * 12)' }}>
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
};

export const Playground = (args) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const steps = getSteps(t);
  return (
    <UaiStepper orientation={args.orientation} size={args.size} navigable={args.navigable}>
      <UaiStep completed heading={steps[0].heading} description={steps[0].description} />
      <UaiStep active heading={steps[1].heading} description={steps[1].description} />
      <UaiStep heading={steps[2].heading} description={steps[2].description} />
    </UaiStepper>
  );
};
Playground.args = { orientation: 'horizontal', size: 'standard', navigable: false };
Playground.argTypes = {
  orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
  size: { control: 'inline-radio', options: ['standard', 'short'] },
  navigable: { control: 'boolean' },
};

export const ShortHorizontal = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const steps = getSteps(t);
  return (
    <UaiStepper orientation="horizontal" size="short">
      <UaiStep completed heading={steps[0].heading} />
      <UaiStep active heading={steps[1].heading} />
      <UaiStep heading={steps[2].heading} />
    </UaiStepper>
  );
};

export const ShortVertical = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const steps = getSteps(t);
  return (
    <UaiStepper orientation="vertical" size="short">
      <UaiStep completed heading={steps[0].heading} />
      <UaiStep active heading={steps[1].heading} />
      <UaiStep heading={steps[2].heading} />
    </UaiStepper>
  );
};

export const Vertical = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const steps = getSteps(t);
  return (
    <UaiStepper orientation="vertical">
      <UaiStep completed heading={steps[0].heading} description={steps[0].description} />
      <UaiStep active heading={steps[1].heading} description={steps[1].description} />
      <UaiStep heading={steps[2].heading} description={steps[2].description} />
      <UaiStep heading={t('doneHeading')} description={t('doneDesc')} />
    </UaiStepper>
  );
};

export const States = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <UaiStepper>
      <UaiStep completed heading={t('completedHeading')} description={t('completedDesc')} />
      <UaiStep active heading={t('activeHeading')} description={t('activeDesc')} />
      <UaiStep heading={t('pendingHeading')} description={t('pendingDesc')} />
      <UaiStep disabled heading={t('disabledHeading')} description={t('disabledDesc')} />
    </UaiStepper>
  );
};

export const Controlled = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const steps = getSteps(t);
  const [current, setCurrent] = useState(0);

  // React reapplies props on every render, so active/completed come from state instead of the stepper methods.
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
      <UaiStepper>
        {steps.map((step, index) => (
          <UaiStep
            key={index}
            active={index === current}
            completed={index < current}
            heading={step.heading}
            description={step.description}
          />
        ))}
      </UaiStepper>
      <UaiPaper elevation="none" border style={{ padding: 'var(--uai-spacing-md)' }}>
        {current < steps.length ? `${t('stepPrefix')} ${steps[current].heading}` : t('finished')}
      </UaiPaper>
      <div style={{ display: 'flex', gap: 'var(--uai-spacing-xs)' }}>
        {current > 0 && current < steps.length && (
          <UaiButton variant="secondary" onClick={() => setCurrent(current - 1)}>
            {t('back')}
          </UaiButton>
        )}
        {current < steps.length && (
          <UaiButton onClick={() => setCurrent(current + 1)}>
            {current === steps.length - 1 ? t('finish') : t('nextStep')}
          </UaiButton>
        )}
      </div>
    </div>
  );
};

export const Navigable = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const steps = getSteps(t);
  const [current, setCurrent] = useState(0);
  const [done, setDone] = useState([]);
  const [values, setValues] = useState({ 0: '', 1: '', 2: '' });

  // The stepper only reports the choice: step state and answers live here, so going back keeps everything.
  const complete = () => setDone((prev) => (prev.includes(current) ? prev : [...prev, current]));

  const advance = () => {
    complete();
    setCurrent(current + 1);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
      <UaiStepper navigable onUaiStepChange={(event) => setCurrent(event.detail.index)}>
        {steps.map((step, index) => (
          <UaiStep
            key={index}
            active={index === current}
            completed={done.includes(index)}
            disabled={index > 0 && !done.includes(index - 1) && index !== current}
            heading={step.heading}
            description={step.description}
          />
        ))}
      </UaiStepper>
      <UaiInput
        key={current}
        label={steps[current].heading}
        value={values[current]}
        onUaiChange={(event) => setValues((prev) => ({ ...prev, [current]: event.detail.value }))}
      />
      <div>
        {current < steps.length - 1 ? (
          <UaiButton disabled={!values[current]} onClick={advance}>
            {t('nextStep')}
          </UaiButton>
        ) : (
          <UaiButton disabled={!values[current]} onClick={complete}>
            {t('finish')}
          </UaiButton>
        )}
      </div>
    </div>
  );
};
