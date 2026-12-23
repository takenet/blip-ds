import React from 'react';
import {
  UaiButton,
  UaiEmptyState,
  UaiPaper,
  UaiThemeProvider,
} from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-empty-state.mdx';

const COPY = {
  en: {
    retry: 'Try again',
    stateHeading: 'Short state heading',
    stateDescription: 'Explain what happened and what the user can do next.',
    chooseConversation: 'Choose a conversation',
    chooseConversationDesc: 'Select a conversation from the list to follow the support session.',
    loadError: 'Could not load conversations',
    noContacts: 'No contacts in this period',
    noContactsBody: 'No one contacted the operation in this period.',
    viewOtherPeriod: 'View another period',
    clearFilters: 'Clear filters',
    noResults: 'No results',
    noResultsDesc: 'Try another term or clear the filters.',
    newSearch: 'New search',
  },
  'pt-BR': {
    retry: 'Tentar de novo',
    stateHeading: 'Título curto do estado',
    stateDescription: 'Explique o que aconteceu e o que a pessoa pode fazer agora.',
    chooseConversation: 'Escolha uma conversa',
    chooseConversationDesc: 'Selecione uma conversa na lista para acompanhar o atendimento.',
    loadError: 'Não foi possível carregar as conversas',
    noContacts: 'Nenhum contato no período',
    noContactsBody: 'Ninguém falou com a operação no período.',
    viewOtherPeriod: 'Ver outro período',
    clearFilters: 'Limpar filtros',
    noResults: 'Nenhum resultado',
    noResultsDesc: 'Tente outro termo ou limpe os filtros.',
    newSearch: 'Nova busca',
  },
  es: {
    retry: 'Intentar de nuevo',
    stateHeading: 'Título corto del estado',
    stateDescription: 'Explica qué ocurrió y qué puede hacer la persona ahora.',
    chooseConversation: 'Elige una conversación',
    chooseConversationDesc: 'Selecciona una conversación de la lista para seguir la atención.',
    loadError: 'No se pudieron cargar las conversaciones',
    noContacts: 'Ningún contacto en el período',
    noContactsBody: 'Nadie se comunicó con la operación en este período.',
    viewOtherPeriod: 'Ver otro período',
    clearFilters: 'Limpiar filtros',
    noResults: 'Sin resultados',
    noResultsDesc: 'Prueba otro término o limpia los filtros.',
    newSearch: 'Nueva búsqueda',
  },
};

export default {
  id: 'uai-components-empty-state',
  title: 'Components/Feedback/Empty State',
  component: UaiEmptyState,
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

const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(var(--uai-width-panel), 1fr))',
  gap: 'var(--uai-spacing-md)',
  alignItems: 'start',
};
const narrow = { maxWidth: 'var(--uai-width-panel)' };

// The action of each variant, as in the Figma masters: outline short on page, text short on inline.
const RetryButton = ({ variant, locale }) => (
  <UaiButton
    slot="actions"
    variant={variant === 'inline' ? 'text' : 'outline'}
    color="content"
    size="short"
    iconLeft="refresh"
  >
    {translate(COPY, 'retry', locale)}
  </UaiButton>
);

export const Playground = ({ showActions, ...args }) => {
  const locale = useStorybookLocale();
  return (
    <div style={args.variant === 'inline' ? narrow : undefined}>
      <UaiEmptyState {...args}>{showActions && <RetryButton variant={args.variant} locale={locale} />}</UaiEmptyState>
    </div>
  );
};
Playground.args = {
  variant: 'page',
  tone: 'neutral',
  icon: 'message-ballon',
  heading: 'Short state heading',
  headingTag: 'h2',
  description: 'Explain what happened and what the user can do next.',
  showActions: true,
};
Playground.argTypes = {
  variant: { control: 'select', options: ['page', 'inline'] },
  tone: { control: 'select', options: ['neutral', 'error'] },
  icon: { control: 'text' },
  heading: { control: 'text' },
  headingTag: { control: 'select', options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'] },
  description: { control: 'text' },
  showActions: { control: 'boolean', description: 'Populates the actions slot (story-only).' },
};

export const Variants = () => {
  const locale = useStorybookLocale();
  return (
    <div style={grid}>
      {['page', 'inline'].map((variant) =>
        ['neutral', 'error'].map((tone) => (
          <div key={`${variant}-${tone}`} style={variant === 'inline' ? narrow : undefined}>
            <UaiEmptyState
              variant={variant}
              tone={tone}
              heading={translate(COPY, 'stateHeading', locale)}
              description={translate(COPY, 'stateDescription', locale)}
            >
              <RetryButton variant={variant} locale={locale} />
            </UaiEmptyState>
          </div>
        )),
      )}
    </div>
  );
};

export const InsidePaper = () => {
  const locale = useStorybookLocale();
  return (
    <UaiPaper>
      <UaiEmptyState
        heading={translate(COPY, 'chooseConversation', locale)}
        description={translate(COPY, 'chooseConversationDesc', locale)}
      />
    </UaiPaper>
  );
};

export const InlineError = () => {
  const locale = useStorybookLocale();
  return (
    <div style={narrow}>
      <UaiEmptyState variant="inline" tone="error" heading={translate(COPY, 'loadError', locale)}>
        <RetryButton variant="inline" locale={locale} />
      </UaiEmptyState>
    </div>
  );
};

export const RichDescription = () => {
  const locale = useStorybookLocale();
  return (
    <div style={narrow}>
      <UaiEmptyState variant="inline" icon="search" heading={translate(COPY, 'noContacts', locale)}>
        <span>
          {translate(COPY, 'noContactsBody', locale)}{' '}
          <a href="#rich-description">{translate(COPY, 'viewOtherPeriod', locale)}</a>
        </span>
        <UaiButton slot="actions" variant="text" color="content" size="short">
          {translate(COPY, 'clearFilters', locale)}
        </UaiButton>
      </UaiEmptyState>
    </div>
  );
};

export const TwoActions = () => {
  const locale = useStorybookLocale();
  return (
    <UaiEmptyState
      icon="search"
      heading={translate(COPY, 'noResults', locale)}
      description={translate(COPY, 'noResultsDesc', locale)}
    >
      <UaiButton slot="actions" variant="outline" color="content" size="short">
        {translate(COPY, 'clearFilters', locale)}
      </UaiButton>
      <UaiButton slot="actions" variant="solid" size="short">
        {translate(COPY, 'newSearch', locale)}
      </UaiButton>
    </UaiEmptyState>
  );
};
