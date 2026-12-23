import React, { useState } from 'react';
import { UaiButton, UaiPageHeader, UaiThemeProvider, UaiTypo } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-page-header.mdx';

const COPY = {
  en: {
    home: 'Home',
    service: 'Support',
    team: 'Team',
    reports: 'Reports',
    monthlyReport: 'Monthly report',
    export: 'Export',
    createReport: 'Create report',
    noAction: 'No action yet.',
    exportRequested: 'Export requested.',
    creationRequested: 'Creation requested.',
    templateCreationRequested: 'Creation from template requested.',
    editHint: 'Edit the current item below; confirm empty to see the error or cancel. Actions remain available.',
    notFallback: 'This title is not a fallback',
    unavailableActionsHeading: 'Report with unavailable actions',
    exportUnavailable: 'Export unavailable',
    saving: 'Saving',
    longReportTitle: 'Monthly support report across all teams in the organization',
    exportReport: 'Export report',
    chooseAction: 'Choose an action.',
    reportCreationActions: 'Report creation actions',
    createFromTemplate: 'Create from template',
    secondaryNoEdit: 'Secondary without editing (default: editable=false): navigation and actions.',
    secondaryWithEdit: 'Secondary with editing (editable): only the current item can be renamed.',
    themeDesc: 'primary, secondary, and interactive editing.',
  },
  'pt-BR': {
    home: 'Início',
    service: 'Atendimento',
    team: 'Equipe',
    reports: 'Relatórios',
    monthlyReport: 'Relatório mensal',
    export: 'Exportar',
    createReport: 'Criar relatório',
    noAction: 'Nenhuma ação.',
    exportRequested: 'Exportação solicitada.',
    creationRequested: 'Criação solicitada.',
    templateCreationRequested: 'Criação a partir de modelo solicitada.',
    editHint: 'Edite o atual abaixo; confirme vazio para ver erro ou cancele. As ações continuam disponíveis.',
    notFallback: 'Este título não é fallback',
    unavailableActionsHeading: 'Relatório com ações indisponíveis',
    exportUnavailable: 'Exportar indisponível',
    saving: 'Salvando',
    longReportTitle: 'Relatório mensal de atendimento de todas as equipes da organização',
    exportReport: 'Exportar relatório',
    chooseAction: 'Escolha uma ação.',
    reportCreationActions: 'Ações de criação do relatório',
    createFromTemplate: 'Criar a partir de modelo',
    secondaryNoEdit: 'Secondary sem edição (padrão: editable=false): navegação e ações.',
    secondaryWithEdit: 'Secondary com edição (editable): somente o item atual pode ser renomeado.',
    themeDesc: 'primary, secondary e edição interativa.',
  },
  es: {
    home: 'Inicio',
    service: 'Atención',
    team: 'Equipo',
    reports: 'Informes',
    monthlyReport: 'Informe mensual',
    export: 'Exportar',
    createReport: 'Crear informe',
    noAction: 'Ninguna acción.',
    exportRequested: 'Exportación solicitada.',
    creationRequested: 'Creación solicitada.',
    templateCreationRequested: 'Creación desde plantilla solicitada.',
    editHint: 'Edita el elemento actual abajo; confirma vacío para ver el error o cancela. Las acciones siguen disponibles.',
    notFallback: 'Este título no es un respaldo',
    unavailableActionsHeading: 'Informe con acciones no disponibles',
    exportUnavailable: 'Exportar no disponible',
    saving: 'Guardando',
    longReportTitle: 'Informe mensual de atención de todos los equipos de la organización',
    exportReport: 'Exportar informe',
    chooseAction: 'Elige una acción.',
    reportCreationActions: 'Acciones de creación del informe',
    createFromTemplate: 'Crear desde plantilla',
    secondaryNoEdit: 'Secondary sin edición (predeterminado: editable=false): navegación y acciones.',
    secondaryWithEdit: 'Secondary con edición (editable): solo el elemento actual puede renombrarse.',
    themeDesc: 'primary, secondary y edición interactiva.',
  },
};

export default {
  id: 'uai-components-page-header',
  title: 'Components/Layout/Page Header',
  component: UaiPageHeader,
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

const defaultItems = [
  { label: 'Home', href: '#home' },
  { label: 'Support', href: '#support' },
  { label: 'Team' },
  { label: 'Reports', href: '#reports' },
  { label: 'Monthly report' },
];
const getItems = (t) => [
  { label: t('home'), href: '#home' },
  { label: t('service'), href: '#support' },
  { label: t('team') },
  { label: t('reports'), href: '#reports' },
  { label: t('monthlyReport') },
];
const toComponentLanguage = (locale) => (locale === 'pt-BR' ? 'pt_BR' : locale === 'es' ? 'es_ES' : 'en_US');
const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)', minWidth: 0 };
const group = { display: 'flex', flexWrap: 'wrap', gap: 'var(--uai-spacing-xs)', alignItems: 'center' };

export const Playground = (args) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <UaiPageHeader {...args}>
      <UaiButton slot="actions" variant="outline" color="content">{t('export')}</UaiButton>
      <UaiButton slot="actions">{t('createReport')}</UaiButton>
    </UaiPageHeader>
  );
};
Playground.args = { level: 'primary', heading: 'Reports', items: defaultItems, wrapItems: true, editable: false, language: 'en_US', labels: {} };
Playground.argTypes = {
  level: { control: 'select', options: ['primary', 'secondary'], description: 'Visual level, not depth. Default primary: title; secondary: items.' },
  heading: { control: 'text', description: 'Primary title, empty by default. Not editable and not a fallback for secondary.' },
  items: { control: 'object', description: 'Array of { label, href? } or JSON, default []. Forwarded to the secondary breadcrumb.' },
  wrapItems: { control: 'boolean', description: 'Default true. More than three items collapses intermediate items; false shows all.' },
  editable: { control: 'boolean', description: 'Default false. Edits only the current secondary item; does not edit title.' },
  language: { control: 'select', options: ['pt_BR', 'en_US', 'es_ES'], description: 'Default pt_BR; forwarded to the secondary breadcrumb.' },
  labels: { control: 'object', description: 'Partial<UaiBreadcrumbLabels>: navigation, hiddenItems, edit, input, confirm, cancel, required, empty. Forwarded to the breadcrumb.' },
  onUaiBreadcrumbItemClick: { action: 'uaiBreadcrumbItemClick', control: false, description: 'Child event, not re-emitted: { label, href? }.' },
  onUaiBreadcrumbItemEdit: { action: 'uaiBreadcrumbItemEdit', control: false, description: 'Child event, not re-emitted: { index, oldValue, value }.' },
};

export const Usage = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [editedLabels, setEditedLabels] = useState({});
  const [messageKey, setMessageKey] = useState('noAction');
  const [rawMessage, setRawMessage] = useState(null);
  const hierarchy = getItems(t).map((item, idx) => (editedLabels[idx] ? { ...item, label: editedLabels[idx] } : item));
  return (
    <div style={column}>
      <UaiPageHeader
        level="secondary"
        items={hierarchy}
        language={toComponentLanguage(locale)}
        editable
        onUaiBreadcrumbItemClick={(event) => setRawMessage(JSON.stringify(event.detail))}
        onUaiBreadcrumbItemEdit={(event) => {
          const { index, value } = event.detail;
          setEditedLabels((current) => ({ ...current, [index]: value }));
          setRawMessage(JSON.stringify(event.detail));
        }}
      >
        <UaiButton slot="actions" variant="outline" color="content" onUaiClick={() => { setRawMessage(null); setMessageKey('exportRequested'); }}>{t('export')}</UaiButton>
        <UaiButton slot="actions" onUaiClick={() => { setRawMessage(null); setMessageKey('creationRequested'); }}>{t('createReport')}</UaiButton>
      </UaiPageHeader>
      <UaiTypo tag="p" variant="body-base" aria-live="polite">{rawMessage ?? t(messageKey)}</UaiTypo>
    </div>
  );
};
Usage.parameters = {
  docs: { source: { language: 'jsx', code: `import React, { useState } from 'react';
import { UaiButton, UaiPageHeader, UaiThemeProvider } from 'blip-ds-react/dist/components';
import 'blip-tokens/uai-icons/css';

export function ReportPageHeader() {
  const [items, setItems] = useState([
    { label: 'Home', href: '#home' },
    { label: 'Reports', href: '#reports' },
    { label: 'Monthly report' },
  ]);
  const [message, setMessage] = useState('');
  const handleEdit = (event) => {
    const { index, oldValue, value } = event.detail;
    // The application is responsible for persistence and error handling.
    setItems((current) => current.map((item, position) =>
      position === index ? { ...item, label: value } : item));
    setMessage(JSON.stringify({ index, oldValue, value }));
  };
  return (
    <UaiThemeProvider theme="light">
      <UaiPageHeader level="secondary" items={items} editable
        language="en_US" labels={{ edit: 'Rename report' }}
        onUaiBreadcrumbItemEdit={handleEdit}
        onUaiBreadcrumbItemClick={(event) => console.info(event.detail)}>
        <UaiButton slot="actions" variant="outline" color="content"
          onUaiClick={() => setMessage('Export requested.')}>Export</UaiButton>
        <UaiButton slot="actions"
          onUaiClick={() => setMessage('Creation requested.')}>Create report</UaiButton>
      </UaiPageHeader>
      <p role="status">{message}</p>
    </UaiThemeProvider>
  );
}` } },
};

export const States = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const items = getItems(t);
  return (
    <div style={column}>
      <UaiPageHeader heading={t('reports')} />
      <UaiPageHeader level="secondary" items={items} language={toComponentLanguage(locale)} />
      <UaiTypo tag="p" variant="body-base">{t('editHint')}</UaiTypo>
      <Usage />
      <UaiPageHeader level="secondary" heading={t('notFallback')} items={[]} language={toComponentLanguage(locale)} />
      <UaiPageHeader heading={t('unavailableActionsHeading')}>
        <UaiButton slot="actions" disabled variant="outline" color="content">{t('exportUnavailable')}</UaiButton>
        <UaiButton slot="actions" loading>{t('saving')}</UaiButton>
      </UaiPageHeader>
    </div>
  );
};

export const Hierarchy = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const items = getItems(t);
  const language = toComponentLanguage(locale);
  return (
    <div style={column}>
      <UaiPageHeader level="secondary" items={items} language={language} />
      <UaiPageHeader level="secondary" items={items} wrapItems={false} language={language} />
      <div style={{ width: 'var(--uai-width-panel)', maxWidth: '100%' }}>
        <UaiPageHeader
          level="secondary"
          items={[...items.slice(0, -1), { label: t('longReportTitle') }]}
          wrapItems={false}
          language={language}
          editable
        >
          <UaiButton slot="actions" variant="outline" color="content">{t('exportReport')}</UaiButton>
          <UaiButton slot="actions">{t('createReport')}</UaiButton>
        </UaiPageHeader>
      </div>
    </div>
  );
};

export const SplitActions = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [messageKey, setMessageKey] = useState('chooseAction');
  return (
    <div style={column}>
      <UaiPageHeader heading={t('reports')}>
        <div slot="actions" role="group" aria-label={t('reportCreationActions')} style={group}>
          <UaiButton onUaiClick={() => setMessageKey('creationRequested')}>{t('createReport')}</UaiButton>
          <UaiButton variant="outline" color="content" onUaiClick={() => setMessageKey('templateCreationRequested')}>{t('createFromTemplate')}</UaiButton>
        </div>
      </UaiPageHeader>
      <UaiTypo tag="p" variant="body-base" aria-live="polite">{t(messageKey)}</UaiTypo>
    </div>
  );
};

export const EditingOptional = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const items = getItems(t);
  return (
    <div style={column}>
      <UaiTypo tag="p" variant="body-base">{t('secondaryNoEdit')}</UaiTypo>
      <UaiPageHeader level="secondary" items={items.slice(-3)} language={toComponentLanguage(locale)}>
        <UaiButton slot="actions">{t('createReport')}</UaiButton>
      </UaiPageHeader>
      <UaiTypo tag="p" variant="body-base">{t('secondaryWithEdit')}</UaiTypo>
      <Usage />
    </div>
  );
};

export const Localization = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const items = getItems(t);
  return (
    <div style={column}>
      {['pt_BR', 'en_US', 'es_ES'].map((language) => (
        <UaiPageHeader key={language} level="secondary" items={items} editable language={language} />
      ))}
      <UaiPageHeader level="secondary" items={items} editable language="en_US" labels={{ navigation: 'Report hierarchy', edit: 'Rename report', required: 'Enter a report name.' }} />
    </div>
  );
};

export const Themes = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      {['light', 'dark'].map((theme) => (
        <UaiThemeProvider key={theme} theme={theme}>
          <div style={{ ...column, padding: 'var(--uai-spacing-md)', background: 'var(--uai-surface-paper)', color: 'var(--uai-content-primary)' }}>
            <UaiTypo tag="p" variant="body-base">{`${theme}: ${t('themeDesc')}`}</UaiTypo>
            <UaiPageHeader heading={t('reports')} />
            <Usage />
          </div>
        </UaiThemeProvider>
      ))}
    </div>
  );
};
