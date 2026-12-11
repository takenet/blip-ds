import React from 'react';
import { UaiActionBar, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import DocumentationTemplate from './uai-action-bar.mdx';

export default {
  title: 'UAI Components/ActionBar',
  component: UaiActionBar,
  tags: ['autodocs'],
  parameters: { docs: { page: DocumentationTemplate } },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <Story />
      </UaiThemeProvider>
    ),
  ],
};

export const Playground = (args) => <UaiActionBar {...args} />;

Playground.args = {
  position: 'docked',
  showCancel: true,
  cancelLabel: 'Cancelar',
  requirementText: 'Requisitos necessários',
  updatedText: 'Última atualização 12/05/2025',
  saving: true,
  savingText: 'Salvando alterações',
  showSecondaryAction: true,
  secondaryLabel: 'Voltar',
  primaryLabel: 'Avançar',
  primaryDisabled: false,
};

Playground.argTypes = {
  position: {
    options: ['floating', 'docked'],
    control: 'select',
  },
};

export const States = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-xl)' }}>
    <UaiActionBar
      position="docked"
      requirementText="Requisitos necessários"
      updatedText="Última atualização 12/05/2025"
      saving
    />
  </div>
);
