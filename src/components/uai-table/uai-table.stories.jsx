import React, { useState } from 'react';
import {
  UaiAvatar,
  UaiButton,
  UaiCheckbox,
  UaiChipTag,
  UaiIconButton,
  UaiInput,
  UaiPagination,
  UaiTable,
  UaiTableBody,
  UaiTableCell,
  UaiTableHeader,
  UaiTableRow,
  UaiTableTh,
  UaiThemeProvider,
  UaiTypo,
} from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-table.mdx';

const COPY = {
  en: {
    name: 'Name',
    createdAt: 'Created at',
    updatedAt: 'Updated at',
    items: 'Items',
    title: 'Title',
    status: 'Status',
    conversations: 'Conversations',
    sortableUsers: 'Sortable users',
    clickableRows: 'Clickable rows',
    lastClickedPrefix: 'Last row clicked via',
    selectableUsers: 'Users with selection',
    selectAll: 'Select all',
    itemSelected: 'item selected',
    itemsSelected: 'items selected',
    lock: 'Lock',
    deleteSelected: 'Delete selected',
    selectPrefix: 'Select',
    moreOptionsFor: 'More options for',
    completeTableLabel: 'Complete table with filters and pagination',
    searchFlowPlaceholder: 'Search flow...',
    filter: 'Filter',
    export: 'Export',
    duplicate: 'Duplicate',
    largeDensityLabel: 'Table in large density',
    flow1: 'Main support',
    flow2: 'Post-sales flow',
    flow3: 'WhatsApp triage',
    flow4: 'Q4 NPS Campaign',
    flow5: 'Onboarding welcome',
    flow6: 'Tier 2 Support Desk',
    statusActive: 'Active',
    statusReview: 'In review',
    statusPaused: 'Paused',
    statusPublished: 'Published',
    statusError: 'Error',
  },
  'pt-BR': {
    name: 'Nome',
    createdAt: 'Criado em',
    updatedAt: 'Atualizado em',
    items: 'Itens',
    title: 'Título',
    status: 'Status',
    conversations: 'Conversas',
    sortableUsers: 'Usuários ordenáveis',
    clickableRows: 'Linhas clicáveis',
    lastClickedPrefix: 'Última linha clicada via',
    selectableUsers: 'Usuários com seleção',
    selectAll: 'Selecionar todos',
    itemSelected: 'item selecionado',
    itemsSelected: 'itens selecionados',
    lock: 'Bloquear',
    deleteSelected: 'Excluir selecionados',
    selectPrefix: 'Selecionar',
    moreOptionsFor: 'Mais opções de',
    completeTableLabel: 'Tabela completa com filtros e paginação',
    searchFlowPlaceholder: 'Buscar fluxo...',
    filter: 'Filtrar',
    export: 'Exportar',
    duplicate: 'Duplicar',
    largeDensityLabel: 'Tabela em densidade large',
    flow1: 'Atendimento principal',
    flow2: 'Fluxo pós-venda',
    flow3: 'Triagem WhatsApp',
    flow4: 'Campanha NPS Q4',
    flow5: 'Boas-vindas Onboarding',
    flow6: 'Suporte Desk N2',
    statusActive: 'Ativo',
    statusReview: 'Em revisão',
    statusPaused: 'Pausado',
    statusPublished: 'Publicado',
    statusError: 'Erro',
  },
  es: {
    name: 'Nombre',
    createdAt: 'Creado el',
    updatedAt: 'Actualizado el',
    items: 'Elementos',
    title: 'Título',
    status: 'Estado',
    conversations: 'Conversaciones',
    sortableUsers: 'Usuarios ordenables',
    clickableRows: 'Filas clicables',
    lastClickedPrefix: 'Última fila clicada mediante',
    selectableUsers: 'Usuarios con selección',
    selectAll: 'Seleccionar todos',
    itemSelected: 'elemento seleccionado',
    itemsSelected: 'elementos seleccionados',
    lock: 'Bloquear',
    deleteSelected: 'Eliminar seleccionados',
    selectPrefix: 'Seleccionar',
    moreOptionsFor: 'Más opciones de',
    completeTableLabel: 'Tabla completa con filtros y paginación',
    searchFlowPlaceholder: 'Buscar flujo...',
    filter: 'Filtrar',
    export: 'Exportar',
    duplicate: 'Duplicar',
    largeDensityLabel: 'Tabla en densidad large',
    flow1: 'Atención principal',
    flow2: 'Flujo posventa',
    flow3: 'Triaje WhatsApp',
    flow4: 'Campaña NPS Q4',
    flow5: 'Bienvenida Onboarding',
    flow6: 'Soporte Desk N2',
    statusActive: 'Activo',
    statusReview: 'En revisión',
    statusPaused: 'Pausado',
    statusPublished: 'Publicado',
    statusError: 'Error',
  },
};

const toPaginationLanguage = (locale) => (locale === 'pt-BR' ? 'pt_BR' : locale === 'es' ? 'es_MX' : 'en_US');

export default {
  id: 'uai-components-table',
  title: 'Components/Layout/Table',
  component: UaiTable,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: { page: DocumentationTemplate },
  },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'} style={{ display: 'block', width: '100%' }}>
        <Story />
      </UaiThemeProvider>
    ),
  ],
};

const COLUMNS = 'var(--uai-spacing-8xl) minmax(0, 2.2fr) minmax(0, 1.4fr) minmax(0, 1.4fr) minmax(0, 1fr) var(--uai-spacing-8xl)';
const ROWS = [
  { id: 1, name: 'Ana Souza', created: '01/01/2000, 00:00:00', updated: '02/01/2000, 10:30:00', status: 'system', label: 'Info' },
  { id: 2, name: 'Bruno Lima', created: '03/01/2000, 08:15:00', updated: '04/01/2000, 18:00:00', status: 'success', label: 'Success' },
  { id: 3, name: 'Carla Dias', created: '05/01/2000, 12:00:00', updated: '06/01/2000, 09:45:00', status: 'warning', label: 'Warning' },
];

export const Playground = (args) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <UaiTable {...args}>
      <UaiTableHeader>
        <UaiTableRow>
          <UaiTableTh>{t('name')}</UaiTableTh>
          <UaiTableTh>{t('createdAt')}</UaiTableTh>
          <UaiTableTh justifyContent="right">{t('items')}</UaiTableTh>
        </UaiTableRow>
      </UaiTableHeader>
      <UaiTableBody>
        {ROWS.map((row) => (
          <UaiTableRow key={row.id}>
            <UaiTableCell>{row.name}</UaiTableCell>
            <UaiTableCell>{row.created}</UaiTableCell>
            <UaiTableCell justifyContent="right">{row.id * 10}</UaiTableCell>
          </UaiTableRow>
        ))}
      </UaiTableBody>
    </UaiTable>
  );
};
Playground.args = { columns: '2fr 2fr 1fr', label: 'Users', size: 'default' };
Playground.argTypes = {
  columns: { control: 'text' },
  label: { control: 'text' },
  size: { control: 'inline-radio', options: ['default', 'large'] },
};

export const Sortable = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [sort, setSort] = useState({ key: 'name', direction: 'ascending' });
  const rows = [...ROWS].sort((a, b) => {
    const order = String(a[sort.key]).localeCompare(String(b[sort.key]));
    return sort.direction === 'ascending' ? order : -order;
  });
  const th = (key, label) => (
    <UaiTableTh
      sortable
      sortDirection={sort.key === key ? sort.direction : 'none'}
      onUaiTableSort={(event) => setSort({ key, direction: event.detail })}
    >
      {label}
    </UaiTableTh>
  );
  return (
    <UaiTable columns="2fr 2fr 2fr" label={t('sortableUsers')}>
      <UaiTableHeader>
        <UaiTableRow>
          {th('name', t('name'))}
          {th('created', t('createdAt'))}
          {th('updated', t('updatedAt'))}
        </UaiTableRow>
      </UaiTableHeader>
      <UaiTableBody>
        {rows.map((row) => (
          <UaiTableRow key={row.id}>
            <UaiTableCell>{row.name}</UaiTableCell>
            <UaiTableCell>{row.created}</UaiTableCell>
            <UaiTableCell>{row.updated}</UaiTableCell>
          </UaiTableRow>
        ))}
      </UaiTableBody>
    </UaiTable>
  );
};

export const Clickable = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [lastClicked, setLastClicked] = useState(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-xs)' }}>
      <UaiTable columns="2fr 2fr 1fr" label={t('clickableRows')}>
        <UaiTableHeader>
          <UaiTableRow>
            <UaiTableTh>{t('name')}</UaiTableTh>
            <UaiTableTh>{t('createdAt')}</UaiTableTh>
            <UaiTableTh justifyContent="right">{t('items')}</UaiTableTh>
          </UaiTableRow>
        </UaiTableHeader>
        <UaiTableBody>
          {ROWS.map((row) => (
            <UaiTableRow key={row.id} clickable onUaiRowClick={() => setLastClicked(row.name)}>
              <UaiTableCell>{row.name}</UaiTableCell>
              <UaiTableCell>{row.created}</UaiTableCell>
              <UaiTableCell justifyContent="right">{row.id * 10}</UaiTableCell>
            </UaiTableRow>
          ))}
        </UaiTableBody>
      </UaiTable>
      {lastClicked && (
        <UaiTypo tag="p" variant="body-sm" margin={false}>
          {t('lastClickedPrefix')} <code>uaiRowClick</code>: {lastClicked}
        </UaiTypo>
      )}
    </div>
  );
};

const SelectionTable = ({ bulk }) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [selected, setSelected] = useState([1, 2]);
  const all = selected.length === ROWS.length;
  const toggle = (id) => setSelected((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));
  const toggleAll = () => setSelected(all ? [] : ROWS.map((row) => row.id));

  return (
    <UaiTable columns={COLUMNS} label={t('selectableUsers')}>
      <UaiTableHeader>
        <UaiTableRow>
          <UaiTableTh justifyContent="center">
            <UaiCheckbox
              aria-label={t('selectAll')}
              checked={all}
              indeterminate={!all && selected.length > 0}
              onUaiChange={toggleAll}
            />
          </UaiTableTh>
          <UaiTableTh>{t('title')}</UaiTableTh>
          <UaiTableTh>{t('createdAt')}</UaiTableTh>
          <UaiTableTh>{t('updatedAt')}</UaiTableTh>
          <UaiTableTh>{t('status')}</UaiTableTh>
          <UaiTableTh />
        </UaiTableRow>
        {bulk && selected.length > 0 && (
          <UaiTableRow variant="bar">
            <UaiTypo tag="span" variant="body-base" margin={false} style={{ flex: 1 }}>
              {selected.length} {selected.length === 1 ? t('itemSelected') : t('itemsSelected')}
            </UaiTypo>
            <UaiIconButton variant="ghost" color="content" size="short" icon="lock" aria-label={t('lock')} />
            <UaiIconButton
              variant="ghost"
              color="content"
              size="short"
              icon="trash"
              aria-label={t('deleteSelected')}
              onUaiClick={() => setSelected([])}
            />
          </UaiTableRow>
        )}
      </UaiTableHeader>
      <UaiTableBody>
        {ROWS.map((row) => (
          <UaiTableRow
            key={row.id}
            clickable
            selected={selected.includes(row.id)}
            onUaiRowClick={() => console.log('Row clicked:', row.name)}
          >
            <UaiTableCell justifyContent="center">
              <UaiCheckbox
                aria-label={`${t('selectPrefix')} ${row.name}`}
                checked={selected.includes(row.id)}
                onUaiChange={() => toggle(row.id)}
              />
            </UaiTableCell>
            <UaiTableCell>
              <UaiAvatar name={row.name} size="extra-small" />
              <UaiTypo tag="span" variant="body-base" margin={false} noWrap>
                {row.name}
              </UaiTypo>
            </UaiTableCell>
            <UaiTableCell>{row.created}</UaiTableCell>
            <UaiTableCell>{row.updated}</UaiTableCell>
            <UaiTableCell>
              <UaiChipTag color={row.status === 'system' ? 'info' : row.status} variant="filled" size="sm">
                {row.label}
              </UaiChipTag>
            </UaiTableCell>
            <UaiTableCell justifyContent="center">
              <UaiIconButton
                variant="ghost"
                color="content"
                size="short"
                icon="more-options-vertical"
                aria-label={`${t('moreOptionsFor')} ${row.name}`}
              />
            </UaiTableCell>
          </UaiTableRow>
        ))}
      </UaiTableBody>
    </UaiTable>
  );
};

export const WithSelection = () => <SelectionTable bulk />;

export const WithSelectionNoBulkBar = () => <SelectionTable bulk={false} />;

const getCompleteRows = (t) => [
  { id: 1, name: t('flow1'), created: '07/12/2026, 11:30', status: 'success', label: t('statusActive'), total: 12480 },
  { id: 2, name: t('flow2'), created: '06/12/2026, 18:15', status: 'warning', label: t('statusReview'), total: 4310 },
  { id: 3, name: t('flow3'), created: '04/12/2026, 09:40', status: 'disabled', label: t('statusPaused'), total: 895 },
  { id: 4, name: t('flow4'), created: '01/12/2026, 16:05', status: 'info', label: t('statusPublished'), total: 29104 },
  { id: 5, name: t('flow5'), created: '28/11/2026, 14:20', status: 'success', label: t('statusActive'), total: 11540 },
  { id: 6, name: t('flow6'), created: '25/11/2026, 10:00', status: 'danger', label: t('statusError'), total: 312 },
];

const CompleteTableDemo = ({ columns }) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const completeRows = getCompleteRows(t);
  const [selected, setSelected] = useState([1]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState({ key: 'name', direction: 'ascending' });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const filtered = completeRows.filter((row) => row.name.toLowerCase().includes(search.toLowerCase()));
  const sorted = [...filtered].sort((a, b) => {
    const order =
      sort.key === 'total' ? a.total - b.total : String(a[sort.key]).localeCompare(String(b[sort.key]));
    return sort.direction === 'ascending' ? order : -order;
  });
  const start = (page - 1) * pageSize;
  const visibleRows = sorted.slice(start, start + pageSize);

  const all = visibleRows.length > 0 && visibleRows.every((r) => selected.includes(r.id));
  const some = visibleRows.some((r) => selected.includes(r.id));
  const toggle = (id) => setSelected((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));
  const toggleAll = () => setSelected(all ? [] : visibleRows.map((row) => row.id));

  return (
    <UaiTable columns={columns} label={t('completeTableLabel')}>
      <div slot="toolbar" style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-xs)', width: '100%' }}>
        <div style={{ width: 'var(--uai-width-tooltip)' }}>
          <UaiInput
            placeholder={t('searchFlowPlaceholder')}
            icon="search"
            value={search}
            onUaiInput={(e) => {
              setSearch(e.target?.value || '');
              setPage(1);
            }}
          />
        </div>
        <UaiButton variant="outline" color="primary" icon="filter">
          {t('filter')}
        </UaiButton>
      </div>

      <UaiTableHeader>
        <UaiTableRow>
          <UaiTableTh sticky="left" justifyContent="center">
            <UaiCheckbox
              aria-label={t('selectAll')}
              checked={all}
              indeterminate={!all && some}
              onUaiChange={toggleAll}
            />
          </UaiTableTh>
          <UaiTableTh
            sortable
            sortDirection={sort.key === 'name' ? sort.direction : 'none'}
            onUaiTableSort={(e) => setSort({ key: 'name', direction: e.detail })}
          >
            {t('name')}
          </UaiTableTh>
          <UaiTableTh>{t('updatedAt')}</UaiTableTh>
          <UaiTableTh>{t('status')}</UaiTableTh>
          <UaiTableTh
            sortable
            justifyContent="right"
            sortDirection={sort.key === 'total' ? sort.direction : 'none'}
            onUaiTableSort={(e) => setSort({ key: 'total', direction: e.detail })}
          >
            {t('conversations')}
          </UaiTableTh>
          <UaiTableTh sticky="right" />
        </UaiTableRow>
        {selected.length > 0 && (
          <UaiTableRow variant="bar">
            <UaiTypo tag="span" variant="body-base" margin={false} style={{ flex: 1 }}>
              {selected.length} {selected.length === 1 ? t('itemSelected') : t('itemsSelected')}
            </UaiTypo>
            <UaiIconButton variant="ghost" color="content" size="short" icon="download" aria-label={t('export')} />
            <UaiIconButton variant="ghost" color="content" size="short" icon="copy" aria-label={t('duplicate')} />
            <UaiIconButton
              variant="ghost"
              color="content"
              size="short"
              icon="trash"
              aria-label={t('deleteSelected')}
              onUaiClick={() => setSelected([])}
            />
          </UaiTableRow>
        )}
      </UaiTableHeader>

      <UaiTableBody>
        {visibleRows.map((row) => (
          <UaiTableRow
            key={row.id}
            clickable
            selected={selected.includes(row.id)}
            onUaiRowClick={() => console.log('Open details:', row.name)}
          >
            <UaiTableCell sticky="left" justifyContent="center">
              <UaiCheckbox
                aria-label={`${t('selectPrefix')} ${row.name}`}
                checked={selected.includes(row.id)}
                onUaiChange={() => toggle(row.id)}
              />
            </UaiTableCell>
            <UaiTableCell>
              <UaiAvatar name={row.name} size="extra-small" />
              <UaiTypo tag="span" variant="body-base" margin={false} noWrap>
                {row.name}
              </UaiTypo>
            </UaiTableCell>
            <UaiTableCell>{row.created}</UaiTableCell>
            <UaiTableCell>
              <UaiChipTag color={row.status} variant="filled" size="sm">
                {row.label}
              </UaiChipTag>
            </UaiTableCell>
            <UaiTableCell justifyContent="right">{row.total.toLocaleString(locale)}</UaiTableCell>
            <UaiTableCell sticky="right" justifyContent="center">
              <UaiIconButton
                variant="ghost"
                color="content"
                size="short"
                icon="more-options-vertical"
                aria-label={`${t('moreOptionsFor')} ${row.name}`}
              />
            </UaiTableCell>
          </UaiTableRow>
        ))}
      </UaiTableBody>

      <UaiPagination
        slot="footer"
        page={page}
        total={sorted.length}
        pageSize={pageSize}
        pageSizeOptions={[5, 10, 20]}
        pageCounter
        language={toPaginationLanguage(locale)}
        onUaiPaginationChange={(e) => setPage(e.detail)}
        onUaiPageSizeChange={(e) => {
          setPageSize(e.detail);
          setPage(1);
        }}
      />
    </UaiTable>
  );
};

export const CompleteWithToolbarAndPagination = () => (
  <CompleteTableDemo columns="var(--uai-spacing-8xl) minmax(0, 2.5fr) minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, 1fr) var(--uai-spacing-8xl)" />
);

export const NarrowScrollStickyColumns = () => (
  <div
    style={{
      maxWidth: 'calc(var(--uai-width-sidebar) * 2)',
      border: 'var(--uai-border-width-default) solid var(--uai-border-default)',
      '--uai-table-min-width': 'var(--uai-width-content)',
    }}
  >
    <CompleteTableDemo columns="var(--uai-spacing-8xl) 2.5fr 1.5fr 1fr 1fr var(--uai-spacing-8xl)" />
  </div>
);

export const LargeDensity = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <UaiTable columns="2fr 2fr 1fr" size="large" label={t('largeDensityLabel')}>
      <UaiTableHeader>
        <UaiTableRow>
          <UaiTableTh>{t('name')}</UaiTableTh>
          <UaiTableTh>{t('createdAt')}</UaiTableTh>
          <UaiTableTh justifyContent="right">{t('items')}</UaiTableTh>
        </UaiTableRow>
      </UaiTableHeader>
      <UaiTableBody>
        {ROWS.map((row) => (
          <UaiTableRow key={row.id} clickable>
            <UaiTableCell>{row.name}</UaiTableCell>
            <UaiTableCell>{row.created}</UaiTableCell>
            <UaiTableCell justifyContent="right">{row.id * 10}</UaiTableCell>
          </UaiTableRow>
        ))}
      </UaiTableBody>
    </UaiTable>
  );
};
