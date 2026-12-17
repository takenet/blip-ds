import React, { useRef, useState } from 'react';
import { UaiActionBar, UaiCheckbox } from '../../../blip-ds-react/dist/components';
import { withUaiTheme } from '../../../.storybook/uai-decorators';
import DocumentationTemplate from './uai-action-bar.mdx';

export default {
  title: 'UAI Components/ActionBar',
  component: UaiActionBar,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: { page: DocumentationTemplate },
  },
  decorators: [withUaiTheme()],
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
