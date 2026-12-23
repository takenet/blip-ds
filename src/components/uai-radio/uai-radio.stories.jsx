import React from 'react';
import { UaiRadio, UaiRadioGroup, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-radio.mdx';

const COPY = {
  en: {
    unselected: 'Unselected',
    selected: 'Selected',
    disabled: 'Disabled',
    selectedDisabled: 'Selected and disabled',
    paymentMethod: 'Payment method',
    creditCard: 'Credit card',
    bankSlip: 'Bank slip',
    pix: 'Pix',
  },
  'pt-BR': {
    unselected: 'Não selecionado',
    selected: 'Selecionado',
    disabled: 'Desabilitado',
    selectedDisabled: 'Selecionado e desabilitado',
    paymentMethod: 'Forma de pagamento',
    creditCard: 'Cartão de crédito',
    bankSlip: 'Boleto',
    pix: 'Pix',
  },
  es: {
    unselected: 'No seleccionado',
    selected: 'Seleccionado',
    disabled: 'Deshabilitado',
    selectedDisabled: 'Seleccionado y deshabilitado',
    paymentMethod: 'Método de pago',
    creditCard: 'Tarjeta de crédito',
    bankSlip: 'Boleta bancaria',
    pix: 'Pix',
  },
};

export default {
  id: 'uai-components-radio',
  title: 'Components/Controls/Radio',
  component: UaiRadio,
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

export const Playground = (args) => <UaiRadio {...args} />;

Playground.args = {
  label: 'Credit card',
  size: 'standard',
  name: 'payment',
  value: 'card',
  checked: false,
  disabled: false,
};

Playground.argTypes = {
  size: { control: 'select', options: ['short', 'standard', 'tall'] },
  label: { description: 'Visible label and accessible name.', control: 'text' },
  name: { description: 'Name used in FormData outside UaiRadioGroup.', control: 'text' },
  value: { description: 'Value submitted when selected.', control: 'text' },
  checked: { description: 'Selected state.', control: 'boolean' },
  disabled: { description: 'Prevents interaction and excludes the value from form submission.', control: 'boolean' },
};

export const States = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      <UaiRadio label={t('unselected')} name="unselected" value="unselected" />
      <UaiRadio label={t('selected')} name="selected" value="selected" checked />
      <UaiRadio label={t('disabled')} name="disabled" value="disabled" disabled />
      <UaiRadio label={t('selectedDisabled')} name="selected-disabled" value="selected-disabled" checked disabled />
    </div>
  );
};

export const Group = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <UaiRadioGroup aria-label={t('paymentMethod')} name="payment" value="card">
      <div style={column}>
        <UaiRadio label={t('creditCard')} value="card" />
        <UaiRadio label={t('bankSlip')} value="invoice" />
        <UaiRadio label={t('pix')} value="pix" />
      </div>
    </UaiRadioGroup>
  );
};

export const Sizes = () => (
  <div style={column}>
    {['short', 'standard', 'tall'].map((size) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-md)' }}>
        <UaiRadio size={size} label={size} value={`${size}-unchecked`} />
        <UaiRadio size={size} aria-label={`${size} checked`} value={`${size}-checked`} checked />
      </div>
    ))}
  </div>
);
