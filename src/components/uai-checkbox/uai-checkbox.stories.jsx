import React, { useState } from 'react';
import { UaiCheckbox, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-checkbox.mdx';

const COPY = {
  en: {
    unchecked: 'Unchecked',
    checked: 'Checked',
    indeterminate: 'Partial selection',
    disabled: 'Disabled',
    checkedDisabled: 'Checked and disabled',
    indeterminateDisabled: 'Partial and disabled',
    acceptUpdates: 'I agree to receive updates',
    submit: 'Submit',
    reset: 'Reset',
  },
  'pt-BR': {
    unchecked: 'Desmarcado',
    checked: 'Marcado',
    indeterminate: 'Seleção parcial',
    disabled: 'Desabilitado',
    checkedDisabled: 'Marcado e desabilitado',
    indeterminateDisabled: 'Parcial e desabilitado',
    acceptUpdates: 'Aceito receber atualizações',
    submit: 'Enviar',
    reset: 'Limpar',
  },
  es: {
    unchecked: 'Desmarcado',
    checked: 'Marcado',
    indeterminate: 'Selección parcial',
    disabled: 'Deshabilitado',
    checkedDisabled: 'Marcado y deshabilitado',
    indeterminateDisabled: 'Parcial y deshabilitado',
    acceptUpdates: 'Acepto recibir actualizaciones',
    submit: 'Enviar',
    reset: 'Limpiar',
  },
};

export default {
  id: 'uai-components-checkbox',
  title: 'Components/Controls/Checkbox',
  component: UaiCheckbox,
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

const column = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--uai-spacing-md)',
};

export const Playground = (args) => <UaiCheckbox {...args} />;

Playground.args = {
  label: 'Receive updates',
  size: 'standard',
  name: 'updates',
  value: 'email',
  checked: false,
  indeterminate: false,
  required: false,
  disabled: false,
};

Playground.argTypes = {
  size: { control: 'select', options: ['short', 'standard', 'tall'] },
  label: { description: 'Visible label and accessible name.', control: 'text' },
  name: { description: 'Field name submitted in FormData when checked.', control: 'text' },
  value: { description: 'Value submitted when checked.', control: 'text' },
  checked: { description: 'Checked state.', control: 'boolean' },
  indeterminate: { description: 'Partial selection state for a group of options.', control: 'boolean' },
  required: { description: 'Requires the checkbox to be checked on form submission.', control: 'boolean' },
  disabled: { description: 'Prevents interaction and excludes the value from form submission.', control: 'boolean' },
};

export const States = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      <UaiCheckbox label={translate(COPY, 'unchecked', locale)} />
      <UaiCheckbox label={translate(COPY, 'checked', locale)} checked />
      <UaiCheckbox label={translate(COPY, 'indeterminate', locale)} indeterminate />
      <UaiCheckbox label={translate(COPY, 'disabled', locale)} disabled />
      <UaiCheckbox label={translate(COPY, 'checkedDisabled', locale)} checked disabled />
      <UaiCheckbox label={translate(COPY, 'indeterminateDisabled', locale)} indeterminate disabled />
    </div>
  );
};

export const Sizes = () => (
  <div style={column}>
    {['short', 'standard', 'tall'].map((size) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-md)' }}>
        <UaiCheckbox size={size} label={size} />
        <UaiCheckbox size={size} aria-label={`${size} checked`} checked />
        <UaiCheckbox size={size} aria-label={`${size} indeterminate`} indeterminate />
      </div>
    ))}
  </div>
);

export const Form = () => {
  const locale = useStorybookLocale();
  const [submitted, setSubmitted] = useState('');
  return (
    <form
      style={column}
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
      }}
    >
      <UaiCheckbox label={translate(COPY, 'acceptUpdates', locale)} name="updates" value="email" required />
      <button type="submit">{translate(COPY, 'submit', locale)}</button>
      <button type="reset">{translate(COPY, 'reset', locale)}</button>
      <output>{submitted}</output>
    </form>
  );
};
