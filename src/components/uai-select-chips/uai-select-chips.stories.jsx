import React from 'react';
import { UaiSelectChips } from '../../../blip-ds-react/dist/components';
import { withUaiTheme } from '../../../.storybook/uai-decorators';
import DocumentationTemplate from './uai-select-chips.mdx';

const SAMPLE_OPTIONS = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'messenger', label: 'Messenger' },
  { value: 'webchat', label: 'Webchat' },
  { value: 'email', label: 'E-mail' },
];

export default {
  title: 'UAI Components/Select Chips',
  component: UaiSelectChips,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      page: DocumentationTemplate,
    },
  },
  decorators: [
    withUaiTheme({
      maxWidth: 'var(--uai-width-menu)',
      minHeight: 'calc(6 * var(--uai-control-height-medium))',
    }),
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
  label: 'Canais ativos',
  placeholder: 'Selecione ou digite um canal',
  chips: ['WhatsApp'],
  canAddNew: true,
  newPrefix: 'Criar: ',
  helperMessage: 'Escolha uma ou mais opções da lista.',
  errorMessage: '',
  successMessage: '',
  size: 'medium',
  type: 'text',
  danger: false,
  success: false,
  disabled: false,
  duplicated: false,
  language: 'pt_BR',
};

export const FeedbackStates = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)', width: '100%' }}>
    <UaiSelectChips
      label="Padrão"
      placeholder="Selecione canais"
      chips={['WhatsApp', 'Instagram']}
      options={SAMPLE_OPTIONS}
      helperMessage="Você pode selecionar múltiplas opções."
    />
    <UaiSelectChips
      label="Erro"
      placeholder="Selecione canais"
      options={SAMPLE_OPTIONS}
      danger
      errorMessage="Selecione pelo menos um canal."
    />
    <UaiSelectChips
      label="Sucesso"
      chips={['WhatsApp']}
      options={SAMPLE_OPTIONS}
      success
      successMessage="Canais validados com sucesso."
    />
    <UaiSelectChips label="Desabilitado" chips={['WhatsApp']} options={SAMPLE_OPTIONS} disabled />
  </div>
);
