import React from 'react';
import { UaiButton, UaiChipTag, UaiSpinner, UaiThemeProvider, UaiTypo } from '../../../blip-ds-react/dist/components';
import DocumentationTemplate from './uai-spinner.mdx';

export default {
  id: 'uai-components-spinner',
  title: 'Components/Feedback/Spinner',
  component: UaiSpinner,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: { page: DocumentationTemplate },
  },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div style={{ padding: 'var(--uai-spacing-md)', backgroundColor: 'var(--uai-surface-paper)' }}>
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
};

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--uai-spacing-lg)' };
const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-lg)' };
const tile = (background) => ({
  display: 'inline-flex',
  padding: 'var(--uai-spacing-md)',
  borderRadius: 'var(--uai-radius-lg)',
  backgroundColor: background,
});

export const Playground = (args) => <UaiSpinner {...args} />;
Playground.args = {
  size: 'standard',
  color: 'main',
  shape: 'lines',
  label: '',
  language: 'pt_BR',
  decorative: false,
};
Playground.argTypes = {
  size: {
    control: 'inline-radio',
    options: ['extra-small', 'small', 'standard'],
    description: 'Tamanho: sizing/sm, sizing/xl ou sizing/4xl.',
  },
  color: {
    control: 'select',
    options: ['main', 'light', 'content', 'positive', 'negative', 'current'],
    description: 'Cor pelo papel do token.',
  },
  shape: { control: 'inline-radio', options: ['lines', 'ring'], description: 'Traços (padrão) ou anel.' },
  label: { control: 'text', description: 'Nome lido pelo leitor de tela.' },
  language: { control: 'select', options: ['pt_BR', 'en_US', 'es_ES'], description: 'Idioma do nome padrão.' },
  decorative: { control: 'boolean', description: 'Esconde do leitor de tela quando o pai já anuncia.' },
};

const usageSource = `<UaiButton loading>Salvando</UaiButton>

<UaiTypo variant="body-sm" tag="p">
  <UaiSpinner size="extra-small" color="current" decorative /> Sincronizando contatos
</UaiTypo>

<UaiSpinner size="small" label="Carregando pedidos" />`;

/** Os três usos mais comuns: no botão (pelo loading), ao lado de um texto e numa área que carrega. */
export const Usage = () => (
  <div style={column}>
    <div style={row}>
      <UaiButton loading>Salvando</UaiButton>
      <UaiTypo
        variant="body-sm"
        tag="p"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--uai-spacing-xs)' }}
      >
        <UaiSpinner size="extra-small" color="current" decorative /> Sincronizando contatos
      </UaiTypo>
    </div>
    <UaiSpinner size="small" label="Carregando pedidos" />
  </div>
);
Usage.parameters = {
  docs: { source: { code: usageSource, language: 'jsx' } },
};

export const Sizes = () => (
  <div style={row}>
    <UaiSpinner size="extra-small" />
    <UaiSpinner size="small" />
    <UaiSpinner size="standard" />
    <span style={{ '--uai-spinner-size': 'var(--uai-sizing-lg)' }}>
      <UaiSpinner size="extra-small" />
    </span>
  </div>
);

export const Shapes = () => (
  <div style={row}>
    <UaiSpinner size="small" shape="lines" />
    <UaiSpinner size="small" shape="ring" />
    <UaiSpinner size="small" shape="ring" style={{ '--uai-spinner-track': 'var(--uai-border-default)' }} />
  </div>
);

/** Cada cor no fundo para o qual o token foi feito. */
export const Colors = () => (
  <div style={row}>
    <span style={tile('var(--uai-surface-paper)')}>
      <UaiSpinner size="small" color="main" />
    </span>
    <span style={tile('var(--uai-action-primary-default)')}>
      <UaiSpinner size="small" color="light" />
    </span>
    <span style={tile('var(--uai-surface-inverse)')}>
      <UaiSpinner size="small" color="content" />
    </span>
    <span style={tile('var(--uai-surface-paper)')}>
      <UaiSpinner size="small" color="positive" />
    </span>
    <span style={tile('var(--uai-surface-paper)')}>
      <UaiSpinner size="small" color="negative" />
    </span>
  </div>
);

/** Composição: em tag, numa frase e numa área vazia que carrega. Em botões, use a prop loading. */
export const InContext = () => (
  <div style={column}>
    <div style={row}>
      <UaiChipTag color="system">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--uai-spacing-2xs)' }}>
          <UaiSpinner size="extra-small" color="current" decorative /> Sincronizando
        </span>
      </UaiChipTag>
      <UaiTypo
        variant="body-sm"
        tag="p"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--uai-spacing-xs)' }}
      >
        Validando o código <UaiSpinner size="extra-small" color="current" decorative />
      </UaiTypo>
    </div>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--uai-spacing-sm)',
        padding: 'var(--uai-spacing-xl)',
        border: 'var(--uai-border-width-default) dashed var(--uai-border-default)',
        borderRadius: 'var(--uai-radius-lg)',
        textAlign: 'center',
      }}
    >
      <UaiSpinner size="small" decorative />
      <UaiTypo variant="body-base" bold="semibold" tag="p">
        Processando sua solicitação
      </UaiTypo>
      <UaiTypo variant="body-sm" tag="p" role="status">
        Aguarde enquanto processamos. Não atualize a página.
      </UaiTypo>
    </div>
  </div>
);
