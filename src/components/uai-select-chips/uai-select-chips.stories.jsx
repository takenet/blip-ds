import React from 'react';
import { UaiSelectChips, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-select-chips.mdx';

const COPY = {
  en: {
    emailOption: 'Email',
    default: 'Default',
    selectChannels: 'Select channels',
    multiSelectHelper: 'You can select multiple options.',
    error: 'Error',
    selectAtLeastOne: 'Select at least one channel.',
    success: 'Success',
    channelsValidated: 'Channels validated successfully.',
    disabled: 'Disabled',
  },
  'pt-BR': {
    emailOption: 'E-mail',
    default: 'Padrão',
    selectChannels: 'Selecione canais',
    multiSelectHelper: 'Você pode selecionar múltiplas opções.',
    error: 'Erro',
    selectAtLeastOne: 'Selecione pelo menos um canal.',
    success: 'Sucesso',
    channelsValidated: 'Canais validados com sucesso.',
    disabled: 'Desabilitado',
  },
  es: {
    emailOption: 'Correo electrónico',
    default: 'Predeterminado',
    selectChannels: 'Selecciona canales',
    multiSelectHelper: 'Puedes seleccionar varias opciones.',
    error: 'Error',
    selectAtLeastOne: 'Selecciona al menos un canal.',
    success: 'Éxito',
    channelsValidated: 'Canales validados con éxito.',
    disabled: 'Deshabilitado',
  },
};

const SAMPLE_OPTIONS = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'messenger', label: 'Messenger' },
  { value: 'webchat', label: 'Webchat' },
  { value: 'email', label: 'Email' },
];

const toComponentLanguage = (locale) => (locale === 'pt-BR' ? 'pt_BR' : locale === 'es' ? 'es_ES' : 'en_US');

export default {
  id: 'uai-components-select-chips',
  title: 'Components/Selection/Select Chips',
  component: UaiSelectChips,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div
          style={{
            width: '100%',
            maxWidth: 'var(--uai-width-menu)',
            minHeight: 'calc(6 * var(--uai-control-height-medium))',
          }}
        >
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
  argTypes: {
    size: {
      control: 'select',
      options: ['short', 'medium'],
    },
    type: {
      control: 'select',
      options: ['text', 'email'],
    },
    language: {
      control: 'select',
      options: ['pt_BR', 'en_US', 'es_ES'],
    },
  },
};

export const Playground = (args) => <UaiSelectChips {...args} options={SAMPLE_OPTIONS} />;

Playground.args = {
  label: 'Active channels',
  placeholder: 'Select or type a channel',
  chips: ['WhatsApp'],
  canAddNew: true,
  newPrefix: 'Create: ',
  helperMessage: 'Choose one or more options from the list.',
  errorMessage: '',
  successMessage: '',
  size: 'medium',
  type: 'text',
  danger: false,
  success: false,
  disabled: false,
  duplicated: false,
  language: 'en_US',
};

export const FeedbackStates = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const options = SAMPLE_OPTIONS.map((opt) => (opt.value === 'email' ? { ...opt, label: t('emailOption') } : opt));
  const language = toComponentLanguage(locale);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)', width: '100%' }}>
      <UaiSelectChips
        label={t('default')}
        placeholder={t('selectChannels')}
        chips={['WhatsApp', 'Instagram']}
        options={options}
        language={language}
        helperMessage={t('multiSelectHelper')}
      />
      <UaiSelectChips
        label={t('error')}
        placeholder={t('selectChannels')}
        options={options}
        language={language}
        danger
        errorMessage={t('selectAtLeastOne')}
      />
      <UaiSelectChips
        label={t('success')}
        chips={['WhatsApp']}
        options={options}
        language={language}
        success
        successMessage={t('channelsValidated')}
      />
      <UaiSelectChips label={t('disabled')} chips={['WhatsApp']} options={options} language={language} disabled />
    </div>
  );
};
