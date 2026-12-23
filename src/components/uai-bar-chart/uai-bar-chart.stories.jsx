import React from 'react';
import { UaiBarChart, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-bar-chart.mdx';

const COPY = {
  en: {
    welcomeFlow: 'Welcome flow',
    invoiceRecovery: 'Invoice recovery',
    npsSurvey: 'NPS survey',
    conversionRate: 'Conversion rate',
  },
  'pt-BR': {
    welcomeFlow: 'Fluxo de boas-vindas',
    invoiceRecovery: 'Recuperação de boleto',
    npsSurvey: 'Pesquisa NPS',
    conversionRate: 'Taxa de conversão',
  },
  es: {
    welcomeFlow: 'Flujo de bienvenida',
    invoiceRecovery: 'Recuperación de factura',
    npsSurvey: 'Encuesta NPS',
    conversionRate: 'Tasa de conversión',
  },
};

const ROI_DATA = [
  { label: 'Black Friday Wpp', value: 94000 },
  { label: 'Cart reactivation', value: 78000 },
  { label: '2026 Launch', value: 62000 },
  { label: 'Post-sale repurchase', value: 44000 },
  { label: 'Loyalty coupon', value: 27000 },
];

export default {
  id: 'uai-components-bar-chart',
  title: 'Components/Data Visualization/Bar Chart',
  component: UaiBarChart,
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
    seriesLabel: { control: 'text' },
    showLegend: { control: 'boolean' },
    format: { options: ['number', 'currency', 'percent'], control: 'select' },
    currency: { control: 'text' },
    language: { options: ['pt_BR', 'en_US', 'es_ES'], control: 'select' },
  },
};

export const Playground = (args) => (
  <div style={{ maxWidth: 'var(--uai-width-content)' }}>
    <UaiBarChart {...args} />
  </div>
);
Playground.args = {
  data: ROI_DATA,
  seriesLabel: 'ROI',
  showLegend: true,
  format: 'currency',
  currency: 'USD',
  language: 'en_US',
};

export const PercentRanking = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ maxWidth: 'var(--uai-width-content)' }}>
      <UaiBarChart
        data={[
          { label: translate(COPY, 'welcomeFlow', locale), value: 86 },
          { label: translate(COPY, 'invoiceRecovery', locale), value: 64 },
          { label: translate(COPY, 'npsSurvey', locale), value: 49 },
        ]}
        seriesLabel={translate(COPY, 'conversionRate', locale)}
        format="percent"
        maxValue={100}
      />
    </div>
  );
};

export const EmptyState = () => (
  <div style={{ maxWidth: 'var(--uai-width-content)' }}>
    <UaiBarChart data={[]} seriesLabel="ROI" />
  </div>
);
