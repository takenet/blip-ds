import React from 'react';
import { UaiButton, UaiSectionTitle, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-section-title.mdx';

const COPY = {
  en: {
    operationalSummary: 'Operational summary',
    exportableReports: 'Exportable reports',
    realtimeData: 'Data updated in real time.',
    export: 'Export',
  },
  'pt-BR': {
    operationalSummary: 'Resumo operacional',
    exportableReports: 'Relatórios exportáveis',
    realtimeData: 'Dados atualizados em tempo real.',
    export: 'Exportar',
  },
  es: {
    operationalSummary: 'Resumen operativo',
    exportableReports: 'Informes exportables',
    realtimeData: 'Datos actualizados en tiempo real.',
    export: 'Exportar',
  },
};

export default {
  id: 'uai-components-section-title',
  title: 'Components/Layout/Section Title',
  component: UaiSectionTitle,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <Story />
      </UaiThemeProvider>
    ),
  ],
  argTypes: {
    heading: { control: 'text', description: 'Main heading text for the section.' },
    description: { control: 'text', description: 'Optional complementary description below the heading.' },
    headingTag: {
      options: ['h2', 'h3', 'h4'],
      control: 'select',
      description: 'Semantic heading level in the page hierarchy.',
    },
  },
};

export const Playground = (args) => <UaiSectionTitle {...args} />;
Playground.args = {
  heading: 'Support metrics',
  description: 'Track conversation volume and resolution during the selected period.',
  headingTag: 'h2',
};

export const WithoutDescription = () => {
  const locale = useStorybookLocale();
  return <UaiSectionTitle heading={translate(COPY, 'operationalSummary', locale)} />;
};

export const WithActions = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <UaiSectionTitle heading={t('exportableReports')} description={t('realtimeData')}>
      <UaiButton slot="actions" variant="outline" size="short" iconLeft="info">
        {t('export')}
      </UaiButton>
    </UaiSectionTitle>
  );
};
