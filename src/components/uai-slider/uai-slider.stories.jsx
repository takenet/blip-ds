import React, { useState } from 'react';
import { UaiSlider, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-slider.mdx';

const COPY = {
  en: {
    defaultFill: 'Default (fill)',
    rangeLabel: 'Range (range)',
    relativePosition: 'Relative position',
    disabled: 'Disabled',
    numericScale: 'Numeric scale',
    plan: 'Plan',
    basicPlan: 'Basic plan',
    intermediatePlan: 'Intermediate plan',
    bestValue: 'Best value',
    completePlan: 'Complete plan',
    temperature: 'Temperature',
  },
  'pt-BR': {
    defaultFill: 'Padrão (fill)',
    rangeLabel: 'Intervalo (range)',
    relativePosition: 'Posição relativa',
    disabled: 'Desabilitado',
    numericScale: 'Escala numérica',
    plan: 'Plano',
    basicPlan: 'Plano básico',
    intermediatePlan: 'Plano intermediário',
    bestValue: 'Melhor custo-benefício',
    completePlan: 'Plano completo',
    temperature: 'Temperatura',
  },
  es: {
    defaultFill: 'Predeterminado (fill)',
    rangeLabel: 'Intervalo (range)',
    relativePosition: 'Posición relativa',
    disabled: 'Deshabilitado',
    numericScale: 'Escala numérica',
    plan: 'Plan',
    basicPlan: 'Plan básico',
    intermediatePlan: 'Plan intermedio',
    bestValue: 'Mejor relación calidad-precio',
    completePlan: 'Plan completo',
    temperature: 'Temperatura',
  },
};

export default {
  id: 'uai-components-slider',
  title: 'Components/Controls/Slider',
  component: UaiSlider,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: { page: DocumentationTemplate },
  },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div
          style={{
            width: '100%',
            boxSizing: 'border-box',
            maxWidth: 'var(--uai-width-dialog)',
            paddingTop: 'var(--uai-spacing-xl)',
          }}
        >
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
};

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-xl)' };

export const Playground = (args) => <UaiSlider {...args} />;
Playground.args = {
  type: 'fill',
  min: 0,
  max: 100,
  step: 10,
  value: 50,
  markers: false,
  label: false,
  showHeader: true,
  headerLabel: 'Model temperature',
  showTooltip: false,
  disabled: false,
};
Playground.argTypes = {
  type: { control: 'select', options: ['fill', 'range', 'no-linear'] },
  min: { control: 'number' },
  max: { control: 'number' },
  step: { control: 'number' },
  markers: { control: 'boolean' },
  label: { control: 'boolean' },
  showHeader: { control: 'boolean' },
  headerLabel: { control: 'text' },
  valueText: { control: 'text' },
  showTooltip: { control: 'boolean' },
  disabled: { control: 'boolean' },
};

export const States = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      <UaiSlider type="fill" value={50} showHeader headerLabel={t('defaultFill')} showTooltip />
      <UaiSlider type="range" value={[20, 80]} showHeader headerLabel={t('rangeLabel')} />
      <UaiSlider type="no-linear" value={50} step={25} markers label ariaLabel={t('relativePosition')} />
      <UaiSlider type="fill" value={50} disabled showHeader headerLabel={t('disabled')} />
    </div>
  );
};

export const MarkersAndLabels = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      <UaiSlider value={50} min={0} max={100} step={25} markers label ariaLabel={t('numericScale')} />
      <UaiSlider
        value={1}
        markers
        label
        showTooltip
        ariaLabel={t('plan')}
        dataMarkers={[
          { value: 0, name: 'Standard', tooltip: t('basicPlan') },
          { value: 1, name: 'Plus', tooltip: t('intermediatePlan') },
          { value: 2, name: 'Gold', tooltip: t('bestValue') },
          { value: 3, name: 'Platinum', tooltip: t('completePlan') },
        ]}
      />
    </div>
  );
};

export const Usage = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [value, setValue] = useState(50);
  return (
    <UaiSlider
      type="fill"
      min={0}
      max={100}
      step={5}
      value={value}
      showHeader
      headerLabel={t('temperature')}
      valueText={`${value}%`}
      showTooltip
      onUaiChange={(event) => setValue(Number(event.detail.name))}
    />
  );
};
Usage.parameters = {
  docs: {
    source: {
      code: `const [value, setValue] = useState(50);

<UaiThemeProvider theme="light">
  <UaiSlider
    type="fill"
    min={0}
    max={100}
    step={5}
    value={value}
    showHeader
    headerLabel="Temperature"
    valueText={\`\${value}%\`}
    showTooltip
    onUaiChange={(event) => setValue(Number(event.detail.name))}
  />
</UaiThemeProvider>`,
    },
  },
};
