import React, { useState } from 'react';
import { UaiTabGroup, UaiTabItem, UaiThemeProvider, UaiTypo } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-tab-group.mdx';

const COPY = {
  en: {
    projectSections: 'Project sections',
    overview: 'Overview',
    overviewContent: 'Project overview.',
    activity: 'Activity',
    activityContent: 'Recent project activity.',
    settings: 'Settings',
    settingsContent: 'Project settings.',
    summary: 'Summary',
    selectedTabPrefix: 'Selected tab:',
    statesHeading: 'Selection, idle, error, and disabled',
    tabStatesAria: 'Tab states',
    summarySelected: 'Summary selected.',
    projectActivity: 'Project activity.',
    review: 'Review',
    reviewContent: 'Review the data before continuing.',
    unavailable: 'Unavailable',
    unavailableContent: 'Content unavailable.',
    iconsHeading: 'Icons without visible label, with accessible name',
    iconTabsAria: 'Icon tabs',
    adjustments: 'Preferences',
    adjustmentsContent: 'Project preferences.',
    badgesHeading: 'Optional badges: zero and count cap',
    badgeTabsAria: 'Tabs with badges',
    noPending: 'No pending items',
    noPendingContent: 'There are no pending items.',
    pending: 'Pending',
    pendingContent: 'Check the pending items.',
    interactionHint: 'Use the mouse for hover and pressed; use Tab and arrow keys to see focus.',
    conversations: 'Conversations',
    contacts: 'Contacts',
    reports: 'Reports',
    integrations: 'Integrations',
    history: 'History',
    permissions: 'Permissions',
    notifications: 'Notifications',
    contentOfPrefix: 'Content for',
  },
  'pt-BR': {
    projectSections: 'Seções do projeto',
    overview: 'Visão geral',
    overviewContent: 'Visão geral do projeto.',
    activity: 'Atividade',
    activityContent: 'Atividades recentes do projeto.',
    settings: 'Configurações',
    settingsContent: 'Configurações do projeto.',
    summary: 'Resumo',
    selectedTabPrefix: 'Aba selecionada:',
    statesHeading: 'Seleção, repouso, erro e indisponibilidade',
    tabStatesAria: 'Estados das abas',
    summarySelected: 'Resumo selecionado.',
    projectActivity: 'Atividade do projeto.',
    review: 'Revisar',
    reviewContent: 'Revise os dados antes de continuar.',
    unavailable: 'Indisponível',
    unavailableContent: 'Conteúdo indisponível.',
    iconsHeading: 'Ícones sem rótulo visual, com nome acessível',
    iconTabsAria: 'Abas com ícones',
    adjustments: 'Ajustes',
    adjustmentsContent: 'Ajustes do projeto.',
    badgesHeading: 'Indicadores opcionais: zero e limite de contagem',
    badgeTabsAria: 'Abas com indicadores',
    noPending: 'Nenhuma pendência',
    noPendingContent: 'Não há pendências.',
    pending: 'Pendências',
    pendingContent: 'Consulte as pendências.',
    interactionHint: 'Use o mouse para hover e pressed; use Tab e as setas para visualizar o foco.',
    conversations: 'Conversas',
    contacts: 'Contatos',
    reports: 'Relatórios',
    integrations: 'Integrações',
    history: 'Histórico',
    permissions: 'Permissões',
    notifications: 'Notificações',
    contentOfPrefix: 'Conteúdo de',
  },
  es: {
    projectSections: 'Secciones del proyecto',
    overview: 'Vista general',
    overviewContent: 'Vista general del proyecto.',
    activity: 'Actividad',
    activityContent: 'Actividad reciente del proyecto.',
    settings: 'Configuración',
    settingsContent: 'Configuración del proyecto.',
    summary: 'Resumen',
    selectedTabPrefix: 'Pestaña seleccionada:',
    statesHeading: 'Selección, reposo, error y no disponible',
    tabStatesAria: 'Estados de las pestañas',
    summarySelected: 'Resumen seleccionado.',
    projectActivity: 'Actividad del proyecto.',
    review: 'Revisar',
    reviewContent: 'Revisa los datos antes de continuar.',
    unavailable: 'No disponible',
    unavailableContent: 'Contenido no disponible.',
    iconsHeading: 'Íconos sin etiqueta visual, con nombre accesible',
    iconTabsAria: 'Pestañas con íconos',
    adjustments: 'Ajustes',
    adjustmentsContent: 'Ajustes del proyecto.',
    badgesHeading: 'Indicadores opcionales: cero y límite de conteo',
    badgeTabsAria: 'Pestañas con indicadores',
    noPending: 'Sin pendientes',
    noPendingContent: 'No hay pendientes.',
    pending: 'Pendientes',
    pendingContent: 'Consulta los pendientes.',
    interactionHint: 'Usa el ratón para hover y presionado; usa Tab y las flechas para ver el foco.',
    conversations: 'Conversaciones',
    contacts: 'Contactos',
    reports: 'Informes',
    integrations: 'Integraciones',
    history: 'Historial',
    permissions: 'Permisos',
    notifications: 'Notificaciones',
    contentOfPrefix: 'Contenido de',
  },
};

const toComponentLanguage = (locale) => (locale === 'pt-BR' ? 'pt_BR' : locale === 'es' ? 'es_ES' : 'en_US');

export default {
  id: 'uai-components-tab-group',
  title: 'Components/Navigation/Tab Group',
  component: UaiTabGroup,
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

const stack = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-lg)' };
const panel = { padding: 'var(--uai-spacing-md)' };

export const Playground = (args) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <UaiTabGroup
      align={args.align}
      contentScrollable={args.contentScrollable}
      dtButtonPrev={args.dtButtonPrev}
      dtButtonNext={args.dtButtonNext}
      ariaLabel={args.ariaLabel}
      ariaLabelledBy={args.ariaLabelledBy}
      language={args.language}
    >
      <UaiTabItem
        label={args.label}
        open
        icon={args.icon}
        iconPosition={args.iconPosition}
        iconTheme={args.iconTheme}
        iconOnly={args.iconOnly}
        ariaLabel={args.itemAriaLabel}
        error={args.error}
        badge={args.badge}
        badgeShape={args.badgeShape}
        badgeColor={args.badgeColor}
        badgeIcon={args.badgeIcon}
        badgeAnimation={args.badgeAnimation}
        badgePosition={args.badgePosition}
        badgeNumber={args.badgeNumber}
      >
        <div style={panel}><UaiTypo>{t('overviewContent')}</UaiTypo></div>
      </UaiTabItem>
      <UaiTabItem label={t('activity')}>
        <div style={panel}><UaiTypo>{t('activityContent')}</UaiTypo></div>
      </UaiTabItem>
      <UaiTabItem label={t('settings')} disable={args.disable}>
        <div style={panel}><UaiTypo>{t('settingsContent')}</UaiTypo></div>
      </UaiTabItem>
    </UaiTabGroup>
  );
};

Playground.args = {
  align: 'center',
  contentScrollable: true,
  dtButtonPrev: null,
  dtButtonNext: null,
  ariaLabel: 'Project sections',
  ariaLabelledBy: null,
  language: 'en_US',
  label: 'Overview',
  icon: 'home',
  iconPosition: 'left',
  iconTheme: 'outline',
  iconOnly: false,
  itemAriaLabel: null,
  disable: false,
  error: false,
  badge: false,
  badgeShape: 'circle',
  badgeColor: 'system',
  badgeIcon: null,
  badgeAnimation: false,
  badgePosition: 'left',
  badgeNumber: null,
};

Playground.argTypes = {
  align: { description: 'Header alignment when there is no overflow.', options: ['left', 'center', 'right'], control: 'select', table: { defaultValue: { summary: 'center' } } },
  contentScrollable: { description: 'Allows scrolling of the panel content.', control: 'boolean', table: { defaultValue: { summary: 'true' } } },
  dtButtonPrev: { description: 'data-test marker for the previous control; prefer roles in tests.', control: 'text' },
  dtButtonNext: { description: 'data-test marker for the next control; prefer roles in tests.', control: 'text' },
  ariaLabel: { description: 'Accessible name for the tab set.', control: 'text' },
  ariaLabelledBy: { description: 'ID of a visible heading that labels the tab set; takes priority over ariaLabel.', control: 'text' },
  language: { description: 'Language of the scroll controls, without changing item labels.', options: ['pt_BR', 'en_US', 'es_ES'], control: 'select', table: { defaultValue: { summary: 'pt_BR' } } },
  label: { description: 'Label of the first item and fallback accessible name.', control: 'text', table: { category: 'Item' } },
  icon: { description: 'Optional icon name for the first item.', control: 'text', table: { category: 'Item' } },
  iconPosition: { description: 'Icon position relative to the label.', options: ['left', 'right'], control: 'select', table: { category: 'Item' } },
  iconTheme: { description: 'Inherited icon theme; outline is the default.', options: ['outline', 'solid', 'emoji', 'logos'], control: 'select', table: { category: 'Item' } },
  iconOnly: { description: 'Hides the visual label while preserving its accessible name.', control: 'boolean', table: { category: 'Item', defaultValue: { summary: 'false' } } },
  itemAriaLabel: { description: 'ariaLabel prop of the first item: specific accessible name for the tab.', control: 'text', table: { category: 'Item' } },
  disable: { description: 'Disables Settings; the tab cannot be selected.', control: 'boolean', table: { category: 'Item' } },
  error: { description: 'Indicates an error on the first item with a cue in addition to color.', control: 'boolean', table: { category: 'Item' } },
  badge: { description: 'Displays the optional internal badge on the first item.', control: 'boolean', table: { category: 'Optional badge' } },
  badgeShape: { description: 'Inherited badge shape.', options: ['circle', 'square', 'triangle', 'triangle-reverse', 'polygon'], control: 'select', table: { category: 'Optional badge' } },
  badgeColor: { description: 'Semantic color role of the badge.', options: ['system', 'danger', 'warning', 'success', 'neutral'], control: 'select', table: { category: 'Optional badge' } },
  badgeIcon: { description: 'Optional badge icon.', control: 'text', table: { category: 'Optional badge' } },
  badgeAnimation: { description: 'Animates the badge, respecting reduced motion.', control: 'boolean', table: { category: 'Optional badge' } },
  badgePosition: { description: 'Inherited badge position.', options: ['left', 'right'], control: 'select', table: { category: 'Optional badge' } },
  badgeNumber: { description: 'Badge count, including zero; above the cap displays 999+.', control: 'number', table: { category: 'Optional badge' } },
};

const usageSource = `import React, { useState } from 'react';
import { UaiTabGroup, UaiTabItem, UaiThemeProvider, UaiTypo } from 'blip-ds-react/dist/components';
import 'blip-tokens/uai-icons/css';

export function ProjectTabs() {
  const [selected, setSelected] = useState('Summary');

  const handleTabChange = (event) => {
    // detail is the HTMLUaiTabItemElement, not an index or a value object.
    setSelected(event.detail.label);
  };

  return (
    <UaiThemeProvider theme="light">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-lg)' }}>
        <UaiTabGroup ariaLabel="Project sections" onUaiTabChange={handleTabChange}>
          <UaiTabItem label="Summary" open={selected === 'Summary'}>
            <UaiTypo>Project overview.</UaiTypo>
          </UaiTabItem>
          <UaiTabItem label="Activity" open={selected === 'Activity'}>
            <UaiTypo>Recent project activity.</UaiTypo>
          </UaiTabItem>
        </UaiTabGroup>
        <UaiTypo aria-live="polite">Selected tab: {selected}</UaiTypo>
      </div>
    </UaiThemeProvider>
  );
}`;

export const Usage = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [selectedKey, setSelectedKey] = useState('summary');
  const summaryLabel = t('summary');
  const activityLabel = t('activity');
  const handleTabChange = (event) => setSelectedKey(event.detail.label === activityLabel ? 'activity' : 'summary');
  return (
    <div style={stack}>
      <UaiTabGroup ariaLabel={t('projectSections')} language={toComponentLanguage(locale)} onUaiTabChange={handleTabChange}>
        <UaiTabItem label={summaryLabel} open={selectedKey === 'summary'}>
          <UaiTypo>{t('overviewContent')}</UaiTypo>
        </UaiTabItem>
        <UaiTabItem label={activityLabel} open={selectedKey === 'activity'}>
          <UaiTypo>{t('activityContent')}</UaiTypo>
        </UaiTabItem>
      </UaiTabGroup>
      <UaiTypo aria-live="polite">{`${t('selectedTabPrefix')} ${t(selectedKey)}`}</UaiTypo>
    </div>
  );
};
Usage.parameters = { docs: { source: { code: usageSource, language: 'jsx', type: 'code' } } };

export const States = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const language = toComponentLanguage(locale);
  return (
    <div style={stack}>
      <UaiTypo>{t('statesHeading')}</UaiTypo>
      <UaiTabGroup ariaLabel={t('tabStatesAria')} language={language}>
        <UaiTabItem label={t('summary')} open><UaiTypo>{t('summarySelected')}</UaiTypo></UaiTabItem>
        <UaiTabItem label={t('activity')}><UaiTypo>{t('projectActivity')}</UaiTypo></UaiTabItem>
        <UaiTabItem label={t('review')} error><UaiTypo>{t('reviewContent')}</UaiTypo></UaiTabItem>
        <UaiTabItem label={t('unavailable')} disable><UaiTypo>{t('unavailableContent')}</UaiTypo></UaiTabItem>
      </UaiTabGroup>
      <UaiTypo>{t('iconsHeading')}</UaiTypo>
      <UaiTabGroup ariaLabel={t('iconTabsAria')} language={language}>
        <UaiTabItem label={t('overview')} ariaLabel={t('overview')} icon="home" iconOnly open><UaiTypo>{`${t('overview')}.`}</UaiTypo></UaiTabItem>
        <UaiTabItem label={t('adjustments')} ariaLabel={t('adjustments')} icon="settings-general" iconOnly><UaiTypo>{t('adjustmentsContent')}</UaiTypo></UaiTabItem>
      </UaiTabGroup>
      <UaiTypo>{t('badgesHeading')}</UaiTypo>
      <UaiTabGroup ariaLabel={t('badgeTabsAria')} language={language}>
        <UaiTabItem label={t('noPending')} badge badgeNumber={0} open><UaiTypo>{t('noPendingContent')}</UaiTypo></UaiTabItem>
        <UaiTabItem label={t('pending')} badge badgeNumber={1200} badgeColor="danger" badgePosition="right"><UaiTypo>{t('pendingContent')}</UaiTypo></UaiTabItem>
      </UaiTabGroup>
      <UaiTypo>{t('interactionHint')}</UaiTypo>
    </div>
  );
};

export const Overflow = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const tabKeys = ['overview', 'activity', 'conversations', 'contacts', 'reports', 'integrations', 'settings', 'history', 'permissions', 'notifications'];
  return (
    <div style={{ maxWidth: 'var(--uai-width-panel)', width: '100%' }}>
      <UaiTabGroup ariaLabel={t('projectSections')} language={toComponentLanguage(locale)}>
        {tabKeys.map((key, index) => {
          const label = t(key);
          return (
            <UaiTabItem key={key} label={label} open={index === 0}>
              <div style={panel}><UaiTypo>{`${t('contentOfPrefix')} ${label.toLocaleLowerCase(locale)}.`}</UaiTypo></div>
            </UaiTabItem>
          );
        })}
      </UaiTabGroup>
    </div>
  );
};
