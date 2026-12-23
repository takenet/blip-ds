import React from 'react';
import { UaiSparkline, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-sparkline.mdx';

const COPY = {
  en: {
    stableTrend: 'Stable trend',
    growthTrend: 'Growth trend',
    downwardTrend: 'Downward trend',
    constantSeries: 'Constant series with no variation',
  },
  'pt-BR': {
    stableTrend: 'Tendência estável',
    growthTrend: 'Tendência de crescimento',
    downwardTrend: 'Tendência de queda',
    constantSeries: 'Série constante sem variação',
  },
  es: {
    stableTrend: 'Tendencia estable',
    growthTrend: 'Tendencia de crecimiento',
    downwardTrend: 'Tendencia a la baja',
    constantSeries: 'Serie constante sin variación',
  },
};

const toComponentLanguage = (locale) => (locale === 'pt-BR' ? 'pt_BR' : locale === 'es' ? 'es_ES' : 'en_US');

const VARIANTS = ['neutral', 'positive', 'negative'];
const SAMPLE_DATA = [18, 24, 21, 32, 29, 41, 38, 52];

export default {
  id: 'uai-components-sparkline',
  title: 'Components/Data Visualization/Sparkline',
  component: UaiSparkline,
  tags: ['autodocs'],
  parameters: { docs: { page: DocumentationTemplate } },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div style={{ padding: 'var(--uai-spacing-xl)' }}>
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
  argTypes: {
    variant: { options: VARIANTS, control: 'select' },
    smooth: { control: 'boolean' },
    showArea: { control: 'boolean' },
    label: { control: 'text' },
    language: { options: ['pt_BR', 'en_US', 'es_ES'], control: 'select' },
  },
};

export const Playground = (args) => (
  <div style={{ maxWidth: 'var(--uai-width-panel)' }}>
    <UaiSparkline {...args} />
  </div>
);
Playground.args = {
  data: SAMPLE_DATA,
  variant: 'positive',
  smooth: true,
  showArea: true,
  label: 'Positive conversation trend over the last week',
  language: 'en_US',
};

export const Variants = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const language = toComponentLanguage(locale);
  return (
    <div style={{ display: 'grid', gap: 'var(--uai-spacing-lg)', maxWidth: 'var(--uai-width-panel)' }}>
      <UaiSparkline data={[22, 24, 23, 25, 24, 24]} variant="neutral" label={t('stableTrend')} language={language} />
      <UaiSparkline data={[12, 16, 15, 24, 28, 39]} variant="positive" label={t('growthTrend')} language={language} />
      <UaiSparkline data={[40, 36, 38, 27, 21, 14]} variant="negative" label={t('downwardTrend')} language={language} />
    </div>
  );
};

export const ConstantSeries = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ maxWidth: 'var(--uai-width-panel)' }}>
      <UaiSparkline
        data={[30, 30, 30, 30, 30]}
        variant="neutral"
        label={translate(COPY, 'constantSeries', locale)}
        language={toComponentLanguage(locale)}
      />
    </div>
  );
};
