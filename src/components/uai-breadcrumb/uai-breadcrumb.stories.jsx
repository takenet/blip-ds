import React, { useEffect, useState } from 'react';
import { UaiBreadcrumb, UaiThemeProvider, UaiTypo } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-breadcrumb.mdx';

const COPY = {
  en: {
    home: 'Home',
    support: 'Support',
    team: 'Team',
    reports: 'Reports',
    monthlyReport: 'Monthly report',
    noEvents: 'No events.',
    statesIntro: 'Read-only; current with link; editing; empty. Press Tab to inspect focus, edit and submit spaces to see the error.',
    fiveLevels: 'Five levels: open the intermediate items. "Team" has no link.',
    noCollapse: 'Same hierarchy without collapsing: wrapItems=false.',
    threeLevels: 'Three levels do not collapse; JSON is also accepted.',
    withoutEditing: 'Without editing (default: editable=false): navigation only.',
    withEditing: 'With editing (editable): the current item gets a separate trigger to rename.',
    themePrompt: 'open the intermediate items or edit the current one.',
  },
  'pt-BR': {
    home: 'Início',
    support: 'Atendimento',
    team: 'Equipe',
    reports: 'Relatórios',
    monthlyReport: 'Relatório mensal',
    noEvents: 'Nenhum evento.',
    statesIntro: 'Leitura; atual com link; edição; vazio. Use Tab para ver o foco, edite e confirme espaços para ver o erro.',
    fiveLevels: 'Cinco níveis: abra os intermediários. “Equipe” não tem link.',
    noCollapse: 'Mesma hierarquia sem recolhimento: wrapItems=false.',
    threeLevels: 'Três níveis não recolhem; JSON também é aceito.',
    withoutEditing: 'Sem edição (padrão: editable=false): somente navegação.',
    withEditing: 'Com edição (editable): o item atual ganha um gatilho separado para renomear.',
    themePrompt: 'abra os intermediários ou edite o atual.',
  },
  es: {
    home: 'Inicio',
    support: 'Atención',
    team: 'Equipo',
    reports: 'Informes',
    monthlyReport: 'Informe mensual',
    noEvents: 'Ningún evento.',
    statesIntro: 'Solo lectura; actual con enlace; edición; vacío. Usa Tab para ver el foco, edita y confirma espacios para ver el error.',
    fiveLevels: 'Cinco niveles: abre los intermedios. “Equipo” no tiene enlace.',
    noCollapse: 'Misma jerarquía sin colapsar: wrapItems=false.',
    threeLevels: 'Tres niveles no colapsan; también se acepta JSON.',
    withoutEditing: 'Sin edición (predeterminado: editable=false): solo navegación.',
    withEditing: 'Con edición (editable): el elemento actual recibe un botón separado para renombrar.',
    themePrompt: 'abre los intermedios o edita el actual.',
  },
};

const getItems = (locale) => [
  { label: translate(COPY, 'home', locale), href: '#home' },
  { label: translate(COPY, 'support', locale), href: '#support' },
  { label: translate(COPY, 'team', locale) },
  { label: translate(COPY, 'reports', locale), href: '#reports' },
  { label: translate(COPY, 'monthlyReport', locale) },
];

export default {
  id: 'uai-components-breadcrumb',
  title: 'Components/Navigation/Breadcrumb',
  component: UaiBreadcrumb,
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

const defaultItems = getItems('en');
const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)', minWidth: 0 };

export const Playground = (args) => <UaiBreadcrumb {...args} />;
Playground.args = { items: defaultItems, wrapItems: true, editable: false, language: 'en_US', labels: {} };
Playground.argTypes = {
  items: { control: 'object', description: 'Array of { label, href? } or equivalent JSON. Default: []. Last item is current.' },
  wrapItems: { control: 'boolean', description: 'Default true. Collapses intermediate items only above three items; does not limit depth.' },
  editable: { control: 'boolean', description: 'Default false. Enables editing only for the current item, without persisting or mutating items.' },
  language: {
    control: 'select',
    options: ['pt_BR', 'en_US', 'es_ES'],
    description: 'Language of built-in labels; default pt_BR. Does not translate labels received in items.',
  },
  labels: { control: 'object', description: 'Partial<UaiBreadcrumbLabels>: navigation, hiddenItems, edit, input, confirm, cancel, required, empty.' },
  currentHeadingLevel: { control: { type: 'select' }, options: [undefined, 1, 2, 3, 4, 5, 6], description: 'No heading by default. Semantic heading level for the current item; page header passes 1.' },
  onUaiBreadcrumbItemClick: { action: 'uaiBreadcrumbItemClick', control: false, description: 'Link activated: detail { label, href? }; preserves native navigation.' },
  onUaiBreadcrumbItemEdit: { action: 'uaiBreadcrumbItemEdit', control: false, description: 'Edit request: detail { index, oldValue, value }; consumer updates items.' },
};

export const Usage = () => {
  const locale = useStorybookLocale();
  const [hierarchy, setHierarchy] = useState(() => getItems(locale));
  const [lastEvent, setLastEvent] = useState('');

  useEffect(() => {
    setHierarchy(getItems(locale));
  }, [locale]);

  return (
    <div style={column}>
      <UaiBreadcrumb
        items={hierarchy}
        editable
        onUaiBreadcrumbItemClick={(event) => setLastEvent(JSON.stringify(event.detail))}
        onUaiBreadcrumbItemEdit={(event) => {
          const { index, value } = event.detail;
          setHierarchy((current) => current.map((item, position) => (position === index ? { ...item, label: value } : item)));
          setLastEvent(JSON.stringify(event.detail));
        }}
      />
      <UaiTypo tag="p" variant="body-base" aria-live="polite">
        {lastEvent || translate(COPY, 'noEvents', locale)}
      </UaiTypo>
    </div>
  );
};
Usage.parameters = {
  docs: { source: { language: 'jsx', code: `import React, { useState } from 'react';
import { UaiBreadcrumb, UaiThemeProvider } from 'blip-ds-react/dist/components';
import 'blip-tokens/uai-icons/css';

export function PageBreadcrumb() {
  const [items, setItems] = useState([
    { label: 'Home', href: '#home' },
    { label: 'Reports', href: '#reports' },
    { label: 'Monthly report' },
  ]);
  const handleEdit = (event) => {
    const { index, oldValue, value } = event.detail;
    // Persist in your product service and handle failures here if needed.
    setItems((current) => current.map((item, position) =>
      position === index ? { ...item, label: value } : item));
    console.info({ index, oldValue, value });
  };
  return (
    <UaiThemeProvider theme="light">
      <UaiBreadcrumb items={items} editable language="en_US"
        onUaiBreadcrumbItemEdit={handleEdit}
        onUaiBreadcrumbItemClick={(event) => console.info(event.detail)} />
    </UaiThemeProvider>
  );
}` } },
};

export const States = () => {
  const locale = useStorybookLocale();
  const items = getItems(locale);
  return (
    <div style={column}>
      <UaiTypo tag="p" variant="body-base">{translate(COPY, 'statesIntro', locale)}</UaiTypo>
      <UaiBreadcrumb items={items.slice(0, 2)} />
      <UaiBreadcrumb
        items={[
          { label: translate(COPY, 'home', locale), href: '#home' },
          { label: translate(COPY, 'monthlyReport', locale), href: '#monthly' },
        ]}
        editable
      />
      <Usage />
      <UaiBreadcrumb items={[]} />
    </div>
  );
};

export const Hierarchy = () => {
  const locale = useStorybookLocale();
  const items = getItems(locale);
  return (
    <div style={column}>
      <UaiTypo tag="p" variant="body-base">{translate(COPY, 'fiveLevels', locale)}</UaiTypo>
      <UaiBreadcrumb items={items} />
      <UaiTypo tag="p" variant="body-base">{translate(COPY, 'noCollapse', locale)}</UaiTypo>
      <UaiBreadcrumb items={items} wrapItems={false} />
      <UaiTypo tag="p" variant="body-base">{translate(COPY, 'threeLevels', locale)}</UaiTypo>
      <UaiBreadcrumb items={JSON.stringify(items.slice(0, 3))} />
    </div>
  );
};

export const EditingOptional = () => {
  const locale = useStorybookLocale();
  const items = getItems(locale);
  return (
    <div style={column}>
      <UaiTypo tag="p" variant="body-base">{translate(COPY, 'withoutEditing', locale)}</UaiTypo>
      <UaiBreadcrumb items={items.slice(-3)} />
      <UaiTypo tag="p" variant="body-base">{translate(COPY, 'withEditing', locale)}</UaiTypo>
      <Usage />
    </div>
  );
};

export const Localization = () => {
  const locale = useStorybookLocale();
  const items = getItems(locale);
  return (
    <div style={column}>
      {['pt_BR', 'en_US', 'es_ES'].map((language) => (
        <div key={language} style={column}>
          <UaiTypo tag="p" variant="body-base">{language}</UaiTypo>
          <UaiBreadcrumb items={items} editable language={language} />
          <UaiBreadcrumb items={[]} language={language} />
        </div>
      ))}
      <UaiBreadcrumb
        items={items}
        editable
        language="en_US"
        labels={{ navigation: 'Report hierarchy', edit: 'Rename report', required: 'Enter a report name.' }}
      />
    </div>
  );
};

export const Themes = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      {['light', 'dark'].map((theme) => (
        <UaiThemeProvider key={theme} theme={theme}>
          <div style={{ ...column, padding: 'var(--uai-spacing-md)', background: 'var(--uai-surface-paper)', color: 'var(--uai-content-primary)' }}>
            <UaiTypo tag="p" variant="body-base">{`${theme}: ${translate(COPY, 'themePrompt', locale)}`}</UaiTypo>
            <Usage />
          </div>
        </UaiThemeProvider>
      ))}
    </div>
  );
};
