import React from 'react';
import { UaiIllustration, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-illustration.mdx';

const COPY = {
  en: {
    defaultAlt: 'Default illustration',
    emptyStateAlt: 'Empty state illustration',
    brokenImageAlt: 'Broken image illustration',
  },
  'pt-BR': {
    defaultAlt: 'Ilustração padrão',
    emptyStateAlt: 'Ilustração de estado vazio',
    brokenImageAlt: 'Ilustração de imagem quebrada',
  },
  es: {
    defaultAlt: 'Ilustración predeterminada',
    emptyStateAlt: 'Ilustración de estado vacío',
    brokenImageAlt: 'Ilustración de imagen rota',
  },
};

export default {
  id: 'uai-components-illustration',
  title: 'Components/Visual Elements/Illustration',
  component: UaiIllustration,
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
};

const TYPES = [
  'default',
  'empty-states',
  'screens',
  'spots',
  'brand',
  'blip-solid',
  'blip-outline',
  'logo-integration',
  'segmented',
  'smartphone',
];

export const Playground = (args) => (
  <div style={{ width: 'var(--uai-width-menu)', height: 'var(--uai-width-menu)' }}>
    <UaiIllustration {...args} />
  </div>
);

Playground.args = {
  type: 'empty-states',
  name: 'image-not-found',
  alt: 'Illustration',
};

Playground.argTypes = {
  type: {
    table: { defaultValue: { summary: 'default' } },
    description: 'Illustration category in the blip-tokens catalog.',
    options: TYPES,
    control: { type: 'select' },
  },
  name: {
    description: 'Illustration name without file extension.',
    control: 'text',
  },
  alt: {
    description: 'Alternative text for assistive technologies.',
    control: 'text',
  },
  dataTest: {
    description: 'Value forwarded to the data-test attribute.',
    control: 'text',
  },
};

export const EmptyStates = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ display: 'flex', gap: 'var(--uai-spacing-lg)', flexWrap: 'wrap', alignItems: 'center' }}>
      <div style={{ width: 'var(--uai-width-menu)', height: 'var(--uai-width-menu)' }}>
        <UaiIllustration
          type="empty-states"
          name="image-not-found"
          alt={translate(COPY, 'emptyStateAlt', locale)}
        />
      </div>
      <div style={{ width: 'var(--uai-width-menu)', height: 'var(--uai-width-menu)' }}>
        <UaiIllustration
          type="empty-states"
          name="broken-image"
          alt={translate(COPY, 'brokenImageAlt', locale)}
        />
      </div>
    </div>
  );
};
