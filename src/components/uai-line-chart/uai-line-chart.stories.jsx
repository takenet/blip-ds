import React from 'react';
import { UaiLineChart, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-line-chart.mdx';

const COPY = {
  en: {
    invested: 'Amount invested',
    conversations: 'Conversations started',
    revenue: 'Revenue',
    today: 'Today',
    attributedRevenue: 'Attributed revenue',
    operationalCost: 'Operational cost',
    week1: 'Wk 1',
    week2: 'Wk 2',
    week3: 'Wk 3',
    week4: 'Wk 4',
    weeklyResult: 'Weekly result',
  },
  'pt-BR': {
    invested: 'Valor investido',
    conversations: 'Conversas iniciadas',
    revenue: 'Receita',
    today: 'Hoje',
    attributedRevenue: 'Receita atribuída',
    operationalCost: 'Custo operacional',
    week1: 'Sem 1',
    week2: 'Sem 2',
    week3: 'Sem 3',
    week4: 'Sem 4',
    weeklyResult: 'Resultado semanal',
  },
  es: {
    invested: 'Monto invertido',
    conversations: 'Conversaciones iniciadas',
    revenue: 'Ingresos',
    today: 'Hoy',
    attributedRevenue: 'Ingresos atribuidos',
    operationalCost: 'Costo operativo',
    week1: 'Sem 1',
    week2: 'Sem 2',
    week3: 'Sem 3',
    week4: 'Sem 4',
    weeklyResult: 'Resultado semanal',
  },
};

const SERIES = [
  { key: 'invested', label: 'Amount invested' },
  { key: 'conversations', label: 'Conversations started' },
  { key: 'revenue', label: 'Revenue' },
];

const DATA = [
  { key: '20/07', invested: 90000, conversations: 140000, revenue: 210000 },
  { key: '01/08', invested: 120000, conversations: 185000, revenue: 260000 },
  { key: '10/08', invested: 150000, conversations: 240000, revenue: 310000 },
  { key: 'Today', invested: 170000, conversations: 280000, revenue: 350000 },
];

export default {
  id: 'uai-components-line-chart',
  title: 'Components/Data Visualization/Line Chart',
  component: UaiLineChart,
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
    tooltipTitle: { control: 'text' },
    format: { options: ['number', 'currency', 'percent'], control: 'select' },
    currency: { control: 'text' },
    language: { options: ['pt_BR', 'en_US', 'es_ES'], control: 'select' },
    showLegend: { control: 'boolean' },
  },
};

export const Playground = (args) => (
  <div style={{ maxWidth: 'var(--uai-width-content)' }}>
    <UaiLineChart {...args} />
  </div>
);
Playground.args = {
  series: SERIES,
  data: DATA,
  tooltipTitle: 'Evolution',
  format: 'number',
  currency: 'USD',
  language: 'en_US',
  showLegend: true,
};

export const CurrencyEvolution = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const currency = locale === 'pt-BR' ? 'BRL' : 'USD';
  const language = locale === 'pt-BR' ? 'pt_BR' : locale === 'es' ? 'es_ES' : 'en_US';
  return (
    <div style={{ maxWidth: 'var(--uai-width-content)' }}>
      <UaiLineChart
        series={[
          { key: 'revenue', label: t('attributedRevenue'), color: 'ai-start' },
          { key: 'cost', label: t('operationalCost'), color: 'ai-middle' },
        ]}
        data={[
          { label: t('week1'), revenue: 45000, cost: 12000 },
          { label: t('week2'), revenue: 62000, cost: 15000 },
          { label: t('week3'), revenue: 78000, cost: 16500 },
          { label: t('week4'), revenue: 96000, cost: 18000 },
        ]}
        tooltipTitle={t('weeklyResult')}
        format="currency"
        currency={currency}
        language={language}
      />
    </div>
  );
};

export const EmptyState = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const series = [
    { key: 'invested', label: t('invested') },
    { key: 'conversations', label: t('conversations') },
    { key: 'revenue', label: t('revenue') },
  ];
  return (
    <div style={{ maxWidth: 'var(--uai-width-content)' }}>
      <UaiLineChart series={series} data={[]} />
    </div>
  );
};
