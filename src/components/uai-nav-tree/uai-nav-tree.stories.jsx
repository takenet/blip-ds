import React from 'react';
import {
  UaiBadge,
  UaiNavTree,
  UaiNavTreeGroup,
  UaiNavTreeItem,
  UaiThemeProvider,
} from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-nav-tree.mdx';

const COPY = {
  en: {
    campaigns: 'Campaigns',
    ads: 'Ads',
    activeMessages: 'Active messages',
    engagementJourneys: 'Engagement journeys',
    service: 'Support',
    queues: 'Queues',
    errorMonitor: 'Error monitor',
    menu: 'Menu',
    index: 'Index',
    gettingStarted: 'Getting started',
    supportedChannels: 'Supported channels',
    default: 'Default',
    selected: 'Selected',
    loading: 'Loading',
    disable: 'Disabled',
  },
  'pt-BR': {
    campaigns: 'Campanhas',
    ads: 'Anúncios',
    activeMessages: 'Mensagens ativas',
    engagementJourneys: 'Réguas de engajamento',
    service: 'Atendimento',
    queues: 'Filas',
    errorMonitor: 'Monitor de erros',
    menu: 'Menu',
    index: 'Índice',
    gettingStarted: 'Primeiros passos',
    supportedChannels: 'Canais suportados',
    default: 'Padrão',
    selected: 'Selecionado',
    loading: 'Carregando',
    disable: 'Desabilitado',
  },
  es: {
    campaigns: 'Campañas',
    ads: 'Anuncios',
    activeMessages: 'Mensajes activos',
    engagementJourneys: 'Flujos de engagement',
    service: 'Atención',
    queues: 'Colas',
    errorMonitor: 'Monitor de errores',
    menu: 'Menú',
    index: 'Índice',
    gettingStarted: 'Primeros pasos',
    supportedChannels: 'Canales compatibles',
    default: 'Predeterminado',
    selected: 'Seleccionado',
    loading: 'Cargando',
    disable: 'Deshabilitado',
  },
};

export default {
  id: 'uai-components-nav-tree',
  title: 'Components/Navigation/Nav Tree',
  component: UaiNavTree,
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

// The width of a side menu: the tree takes the width of its container.
const menu = {
  width: 'calc(var(--uai-sizing-5xl) * 4)',
  padding: 'var(--uai-spacing-xs)',
  background: 'var(--uai-surface-paper)',
  borderRadius: 'var(--uai-radius-lg)',
};
const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 'var(--uai-spacing-xl)' };
// The rail of the icon-only examples, on the paper of the theme.
const rail = {
  width: 'fit-content',
  padding: 'var(--uai-spacing-xs)',
  background: 'var(--uai-surface-paper)',
  borderRadius: 'var(--uai-radius-lg)',
};

export const Playground = (args) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={menu}>
      <UaiNavTreeGroup collapse="single">
        <UaiNavTree {...args}>
          <UaiNavTreeItem text={t('ads')} selected hasSubpanel />
          <UaiNavTreeItem text={t('activeMessages')} hasSubpanel />
          <UaiNavTreeItem text={t('engagementJourneys')} />
        </UaiNavTree>
      </UaiNavTreeGroup>
    </div>
  );
};
Playground.args = {
  icon: 'megaphone',
  text: 'Campaigns',
  secondaryText: '',
  isOpen: true,
  selected: false,
  loading: false,
  disable: false,
  iconOnly: false,
};
Playground.argTypes = {
  icon: { control: 'text' },
  text: { control: 'text' },
  secondaryText: { control: 'text' },
  isOpen: { control: 'boolean' },
  selected: { control: 'boolean' },
  loading: { control: 'boolean' },
  disable: { control: 'boolean' },
  iconOnly: { control: 'boolean' },
};

/** The states of the Figma (default, selected, loading, disabled), closed and open, and only the icon. */
export const States = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const states = [
    { key: 'default', props: {} },
    { key: 'selected', props: { selected: true } },
    { key: 'loading', props: { loading: true } },
    { key: 'disable', props: { disable: true } },
  ];
  return (
    <div style={row}>
      {[false, true].map((open) => (
        <div key={String(open)} style={menu}>
          <UaiNavTreeGroup collapse="multiple">
            {states.map((state) => (
              <UaiNavTree
                key={state.key}
                icon="megaphone"
                text={`${t('campaigns')} · ${t(state.key)}`}
                isOpen={open}
                {...state.props}
              >
                <UaiNavTreeItem text={t('ads')} />
              </UaiNavTree>
            ))}
          </UaiNavTreeGroup>
        </div>
      ))}
      <div style={rail}>
        <UaiNavTreeGroup iconOnly>
          {states.map((state) => (
            <UaiNavTree
              key={state.key}
              icon="megaphone"
              text={`${t('campaigns')} · ${t(state.key)}`}
              {...state.props}
            />
          ))}
        </UaiNavTreeGroup>
      </div>
    </div>
  );
};

/** A side menu: a parent open with its items (the current page selected), a closed parent and a counter in header-content. */
export const Group = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={row}>
      {['single', 'multiple'].map((collapse) => (
        <div key={collapse} style={menu}>
          <UaiNavTreeGroup collapse={collapse} treeLabel={`${t('menu')} (${collapse})`}>
            <UaiNavTree icon="megaphone" text={t('campaigns')} isOpen>
              <UaiNavTreeItem text={t('ads')} selected hasSubpanel href="#ads" />
              <UaiNavTreeItem text={t('activeMessages')} hasSubpanel />
              <UaiNavTreeItem text={t('engagementJourneys')} />
            </UaiNavTree>
            <UaiNavTree icon="megaphone" text={t('service')} isOpen={collapse === 'multiple'}>
              <UaiNavTreeItem text={t('queues')} />
            </UaiNavTree>
            <UaiNavTree icon="megaphone" text={t('errorMonitor')}>
              <UaiBadge slot="header-content" number={3} />
            </UaiNavTree>
          </UaiNavTreeGroup>
        </div>
      ))}
    </div>
  );
};

/** Only the icons (a narrow rail): the text goes to the tooltip and the aria-label. */
export const IconOnly = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={rail}>
      <UaiNavTreeGroup iconOnly treeLabel={t('menu')}>
        <UaiNavTree icon="megaphone" text={t('campaigns')} selected />
        <UaiNavTree icon="megaphone" text={t('service')} />
        <UaiNavTree icon="megaphone" text={t('errorMonitor')} />
      </UaiNavTreeGroup>
    </div>
  );
};

/** Out of a menu: a docs index without icons, with nested items. */
export const Index = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={menu}>
      <UaiNavTreeGroup collapse="multiple" treeLabel={t('index')}>
        <UaiNavTree text={t('gettingStarted')} />
        <UaiNavTree text={t('supportedChannels')} isOpen>
          <UaiNavTreeItem text="WhatsApp Business" selected />
          <UaiNavTreeItem text="Blip Chat" />
        </UaiNavTree>
      </UaiNavTreeGroup>
    </div>
  );
};
