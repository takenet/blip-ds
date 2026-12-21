import React, { useRef, useState } from 'react';
import { UaiActionBar, UaiCheckbox, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import DocumentationTemplate from './uai-action-bar.mdx';

export default {
  id: 'uai-components-actionbar',
  title: 'Components/Actions/ActionBar',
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

export const ValidationShake = () => {
  const actionBarRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [requirementText, setRequirementText] = useState(null);

  const handlePrimaryAction = () => {
    if (!ready) {
      setRequirementText('Requisitos necessários');
      actionBarRef.current?.shake();
      return;
    }
    setRequirementText(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
      <UaiCheckbox
        label="Requisitos obrigatórios preenchidos"
        checked={ready}
        onUaiChange={(event) => {
          const isChecked = Boolean(event.detail?.checked);
          setReady(isChecked);
          if (isChecked) setRequirementText(null);
        }}
      />
      <UaiActionBar
        ref={actionBarRef}
        position="docked"
        requirementText={requirementText}
        primaryLabel="Avançar"
        onUaiPrimaryAction={handlePrimaryAction}
      />
    </div>
  );
};

export const States = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-xl)' }}>
    <UaiActionBar
      position="docked"
      requirementText="Requisitos necessários"
      updatedText="Última atualização 12/05/2025"
      saving
    />
    <UaiActionBar position="docked" requirementText="Requisitos necessários" />
  </div>
);
