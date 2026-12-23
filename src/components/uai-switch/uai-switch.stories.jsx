import React, { useState } from 'react';
import { UaiSwitch, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-switch.mdx';

const COPY = {
  en: {
    off: 'Off',
    on: 'On',
    disabled: 'Disabled',
    onDisabled: 'On and disabled',
    receiveNotifications: 'Receive notifications',
    emailNotifications: 'Email notifications',
    submit: 'Submit',
    reset: 'Reset',
  },
  'pt-BR': {
    off: 'Desativado',
    on: 'Ativado',
    disabled: 'Indisponível',
    onDisabled: 'Ativado e indisponível',
    receiveNotifications: 'Receber notificações',
    emailNotifications: 'Notificações por e-mail',
    submit: 'Enviar',
    reset: 'Restaurar',
  },
  es: {
    off: 'Desactivado',
    on: 'Activado',
    disabled: 'Deshabilitado',
    onDisabled: 'Activado y deshabilitado',
    receiveNotifications: 'Recibir notificaciones',
    emailNotifications: 'Notificaciones por correo',
    submit: 'Enviar',
    reset: 'Restablecer',
  },
};

export default {
  id: 'uai-components-switch',
  title: 'Components/Controls/Switch',
  component: UaiSwitch,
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

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' };
export const Playground = (args) => <UaiSwitch {...args} />;
Playground.args = {
  label: 'Notifications',
  size: 'standard',
  checked: false,
  disabled: false,
  name: 'notifications',
  value: 'on',
};
Playground.argTypes = {
  size: { control: 'select', options: ['short', 'standard', 'tall'] },
  checked: { control: 'boolean' },
  disabled: { control: 'boolean' },
  'aria-label': { control: 'text' },
  label: { control: 'text' },
};

export const States = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      <UaiSwitch label={t('off')} />
      <UaiSwitch label={t('on')} checked />
      <UaiSwitch label={t('disabled')} disabled />
      <UaiSwitch label={t('onDisabled')} checked disabled />
    </div>
  );
};

export const Sizes = () => (
  <div style={column}>
    {['short', 'standard', 'tall'].map((size) => (
      <UaiSwitch key={size} size={size} label={size} checked />
    ))}
  </div>
);

export const Usage = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [enabled, setEnabled] = useState(false);
  return (
    <UaiSwitch
      label={t('receiveNotifications')}
      checked={enabled}
      onUaiChange={(event) => setEnabled(event.detail.checked)}
    />
  );
};
Usage.parameters = {
  docs: {
    source: {
      code: `const [enabled, setEnabled] = useState(false);

<UaiThemeProvider theme="light">
  <UaiSwitch
    label="Receive notifications"
    checked={enabled}
    onUaiChange={(event) => setEnabled(event.detail.checked)}
  />
</UaiThemeProvider>`,
    },
  },
};

export const Form = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [result, setResult] = useState('');
  return (
    <form
      style={column}
      onSubmit={(event) => {
        event.preventDefault();
        setResult(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
      }}
    >
      <UaiSwitch name="notifications" value="email" label={t('emailNotifications')} />
      <button type="submit">{t('submit')}</button>
      <button type="reset">{t('reset')}</button>
      <output>{result}</output>
    </form>
  );
};
