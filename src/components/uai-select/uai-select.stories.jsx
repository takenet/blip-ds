import React, { useState } from 'react';
import { UaiSelect, UaiSelectOption, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-select.mdx';

const COPY = {
  en: {
    today: 'Today',
    days7: '7 Days',
    days30: '30 Days',
    days90: '90 Days',
    custom: 'Custom',
    date: 'Date',
    placeholder: 'Placeholder',
    singleLineMessage: 'Single-line message',
    selectedValuePrefix: 'Selected value:',
    default: 'Default',
    filled: 'Filled',
    error: 'Error',
    success: 'Success',
    disabled: 'Disabled',
    period: 'Period',
    select: 'Select',
    submit: 'Submit',
  },
  'pt-BR': {
    today: 'Hoje',
    days7: '7 Dias',
    days30: '30 Dias',
    days90: '90 Dias',
    custom: 'Personalizado',
    date: 'Data',
    placeholder: 'Placeholder',
    singleLineMessage: 'Mensagem de 1 linha',
    selectedValuePrefix: 'Valor escolhido:',
    default: 'Padrão',
    filled: 'Preenchido',
    error: 'Erro',
    success: 'Sucesso',
    disabled: 'Desabilitado',
    period: 'Período',
    select: 'Selecione',
    submit: 'Enviar',
  },
  es: {
    today: 'Hoy',
    days7: '7 Días',
    days30: '30 Días',
    days90: '90 Días',
    custom: 'Personalizado',
    date: 'Fecha',
    placeholder: 'Marcador de posición',
    singleLineMessage: 'Mensaje de 1 línea',
    selectedValuePrefix: 'Valor elegido:',
    default: 'Predeterminado',
    filled: 'Completado',
    error: 'Error',
    success: 'Éxito',
    disabled: 'Deshabilitado',
    period: 'Período',
    select: 'Selecciona',
    submit: 'Enviar',
  },
};

export default {
  id: 'uai-components-select',
  title: 'Components/Selection/Select',
  component: UaiSelect,
  tags: ['autodocs'],
  parameters: { docs: { page: DocumentationTemplate } },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div style={{ maxWidth: 'var(--uai-width-menu)', minHeight: 'calc(6 * var(--uai-control-height-medium))' }}>
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
};

const OPTIONS = [
  { value: 'today', label: 'Today' },
  { value: '7', label: '7 Days' },
  { value: '30', label: '30 Days' },
  { value: '90', label: '90 Days' },
  { value: 'custom', label: 'Custom' },
];

const getOptions = (t) => [
  { value: 'today', label: t('today') },
  { value: '7', label: t('days7') },
  { value: '30', label: t('days30') },
  { value: '90', label: t('days90') },
  { value: 'custom', label: t('custom') },
];

export const Playground = (args) => <UaiSelect {...args} options={OPTIONS} />;
Playground.args = {
  label: 'Date',
  placeholder: 'Placeholder',
  helperMessage: 'Single-line message',
  size: 'medium',
  disabled: false,
  danger: false,
  success: false,
  required: false,
};
Playground.argTypes = {
  size: { control: 'select', options: ['short', 'medium'] },
  icon: { control: 'text' },
};

export const Controlled = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [value, setValue] = useState('7');
  return (
    <UaiSelect
      label={t('date')}
      value={value}
      options={getOptions(t)}
      onUaiChange={(event) => setValue(event.detail.value)}
      helperMessage={`${t('selectedValuePrefix')} ${value}`}
    />
  );
};

export const States = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const options = getOptions(t);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
      <UaiSelect label={t('default')} placeholder={t('placeholder')} options={options} helperMessage={t('singleLineMessage')} />
      <UaiSelect label={t('filled')} value="30" options={options} helperMessage={t('singleLineMessage')} />
      <UaiSelect label={t('error')} danger placeholder={t('placeholder')} options={options} errorMessage={t('singleLineMessage')} />
      <UaiSelect label={t('success')} success value="90" options={options} successMessage={t('singleLineMessage')} />
      <UaiSelect label={t('disabled')} disabled placeholder={t('placeholder')} options={options} />
    </div>
  );
};

export const WithIconAndDisabledOption = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const options = getOptions(t);
  return (
    <UaiSelect
      label={t('period')}
      icon="calendar"
      placeholder={t('select')}
      options={[...options.slice(0, 4), { value: 'custom', label: t('custom'), disabled: true }]}
    />
  );
};

export const DeclarativeOptions = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const options = getOptions(t);
  return (
    <UaiSelect label={t('date')} placeholder={t('select')}>
      {options.map((option) => (
        <UaiSelectOption key={option.value} value={option.value}>
          {option.label}
        </UaiSelectOption>
      ))}
    </UaiSelect>
  );
};

export const InsideForm = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        alert(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
      }}
    >
      <UaiSelect name="period" label={t('date')} required placeholder={t('select')} options={getOptions(t)} />
      <button type="submit" style={{ marginTop: 'var(--uai-spacing-md)' }}>
        {t('submit')}
      </button>
    </form>
  );
};
