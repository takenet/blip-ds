import React, { useRef, useState } from 'react';
import { UaiActionBar, UaiCheckbox, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-action-bar.mdx';

const COPY = {
  en: {
    requirementText: 'Required fields missing',
    updatedText: 'Last updated 05/12/2025',
    primaryLabel: 'Continue',
    requirementsFilled: 'Required fields filled',
  },
  'pt-BR': {
    requirementText: 'Requisitos necessários',
    updatedText: 'Última atualização 12/05/2025',
    primaryLabel: 'Avançar',
    requirementsFilled: 'Requisitos obrigatórios preenchidos',
  },
  es: {
    requirementText: 'Requisitos necesarios',
    updatedText: 'Última actualización 12/05/2025',
    primaryLabel: 'Continuar',
    requirementsFilled: 'Requisitos obligatorios completados',
  },
};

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
  cancelLabel: 'Cancel',
  requirementText: 'Required fields missing',
  updatedText: 'Last updated 05/12/2025',
  saving: true,
  savingText: 'Saving changes',
  showSecondaryAction: true,
  secondaryLabel: 'Back',
  primaryLabel: 'Continue',
  primaryDisabled: false,
};

Playground.argTypes = {
  position: {
    options: ['floating', 'docked'],
    control: 'select',
  },
};

export const ValidationShake = () => {
  const locale = useStorybookLocale();
  const actionBarRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [showRequirement, setShowRequirement] = useState(false);

  const handlePrimaryAction = () => {
    if (!ready) {
      setShowRequirement(true);
      actionBarRef.current?.shake();
      return;
    }
    setShowRequirement(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
      <UaiCheckbox
        label={translate(COPY, 'requirementsFilled', locale)}
        checked={ready}
        onUaiChange={(event) => {
          const isChecked = Boolean(event.detail?.checked);
          setReady(isChecked);
          if (isChecked) setShowRequirement(false);
        }}
      />
      <UaiActionBar
        ref={actionBarRef}
        position="docked"
        requirementText={showRequirement ? translate(COPY, 'requirementText', locale) : null}
        primaryLabel={translate(COPY, 'primaryLabel', locale)}
        onUaiPrimaryAction={handlePrimaryAction}
      />
    </div>
  );
};

export const States = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-xl)' }}>
      <UaiActionBar
        position="docked"
        requirementText={translate(COPY, 'requirementText', locale)}
        updatedText={translate(COPY, 'updatedText', locale)}
        saving
      />
      <UaiActionBar position="docked" requirementText={translate(COPY, 'requirementText', locale)} />
    </div>
  );
};
