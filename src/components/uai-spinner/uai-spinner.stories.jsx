import React from 'react';
import { UaiButton, UaiChipTag, UaiSpinner, UaiThemeProvider, UaiTypo } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-spinner.mdx';

const COPY = {
  en: {
    saving: 'Saving',
    syncingContacts: 'Syncing contacts',
    loadingOrders: 'Loading orders',
    syncing: 'Syncing',
    validatingCode: 'Validating code',
    processingTitle: 'Processing your request',
    processingBody: 'Please wait while we process your request. Do not refresh the page.',
  },
  'pt-BR': {
    saving: 'Salvando',
    syncingContacts: 'Sincronizando contatos',
    loadingOrders: 'Carregando pedidos',
    syncing: 'Sincronizando',
    validatingCode: 'Validando o código',
    processingTitle: 'Processando sua solicitação',
    processingBody: 'Aguarde enquanto processamos. Não atualize a página.',
  },
  es: {
    saving: 'Guardando',
    syncingContacts: 'Sincronizando contactos',
    loadingOrders: 'Cargando pedidos',
    syncing: 'Sincronizando',
    validatingCode: 'Validando el código',
    processingTitle: 'Procesando tu solicitud',
    processingBody: 'Espera mientras procesamos tu solicitud. No actualices la página.',
  },
};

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
  language: 'en_US',
  decorative: false,
};
Playground.argTypes = {
  size: {
    control: 'inline-radio',
    options: ['extra-small', 'small', 'standard'],
    description: 'Size: sizing/sm, sizing/xl, or sizing/4xl.',
  },
  color: {
    control: 'select',
    options: ['main', 'light', 'content', 'positive', 'negative', 'current'],
    description: 'Color by token role.',
  },
  shape: { control: 'inline-radio', options: ['lines', 'ring'], description: 'Lines (default) or ring.' },
  label: { control: 'text', description: 'Accessible name read by screen readers.' },
  language: { control: 'select', options: ['pt_BR', 'en_US', 'es_ES'], description: 'Language of the default label.' },
  decorative: { control: 'boolean', description: 'Hides from screen readers when the parent already announces loading.' },
};

const usageSource = `<UaiButton loading>Saving</UaiButton>

<UaiTypo variant="body-sm" tag="p">
  <UaiSpinner size="extra-small" color="current" decorative /> Syncing contacts
</UaiTypo>

<UaiSpinner size="small" label="Loading orders" />`;

/** The three most common usages: in a button (via loading), inline with text, and inside a loading region. */
export const Usage = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      <div style={row}>
        <UaiButton loading>{t('saving')}</UaiButton>
        <UaiTypo
          variant="body-sm"
          tag="p"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--uai-spacing-xs)' }}
        >
          <UaiSpinner size="extra-small" color="current" decorative /> {t('syncingContacts')}
        </UaiTypo>
      </div>
      <UaiSpinner size="small" label={t('loadingOrders')} />
    </div>
  );
};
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

/** Each color shown on the surface background its token is designed for. */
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

/** Composition: inside a tag, inline in a sentence, and inside an empty loading area. For buttons, use the loading prop. */
export const InContext = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      <div style={row}>
        <UaiChipTag color="system">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--uai-spacing-2xs)' }}>
            <UaiSpinner size="extra-small" color="current" decorative /> {t('syncing')}
          </span>
        </UaiChipTag>
        <UaiTypo
          variant="body-sm"
          tag="p"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--uai-spacing-xs)' }}
        >
          {t('validatingCode')} <UaiSpinner size="extra-small" color="current" decorative />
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
          {t('processingTitle')}
        </UaiTypo>
        <UaiTypo variant="body-sm" tag="p" role="status">
          {t('processingBody')}
        </UaiTypo>
      </div>
    </div>
  );
};
