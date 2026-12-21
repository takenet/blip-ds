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
import DocumentationTemplate from './uai-table.mdx';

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

export const Playground = (args) => (
  <UaiTable {...args}>
    <UaiTableHeader>
      <UaiTableRow>
        <UaiTableTh>Nome</UaiTableTh>
        <UaiTableTh>Criado em</UaiTableTh>
        <UaiTableTh justifyContent="right">Itens</UaiTableTh>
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
Playground.args = { columns: '2fr 2fr 1fr', label: 'Usuários', size: 'default' };
Playground.argTypes = {
  columns: { control: 'text' },
  label: { control: 'text' },
  size: { control: 'inline-radio', options: ['default', 'large'] },
};

export const Sortable = () => {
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
    <UaiTable columns="2fr 2fr 2fr" label="Usuários ordenáveis">
      <UaiTableHeader>
        <UaiTableRow>
          {th('name', 'Nome')}
          {th('created', 'Criado em')}
          {th('updated', 'Atualizado em')}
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
  const [lastClicked, setLastClicked] = useState(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-xs)' }}>
      <UaiTable columns="2fr 2fr 1fr" label="Linhas clicáveis">
        <UaiTableHeader>
          <UaiTableRow>
            <UaiTableTh>Nome</UaiTableTh>
            <UaiTableTh>Criado em</UaiTableTh>
            <UaiTableTh justifyContent="right">Itens</UaiTableTh>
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
          Última linha clicada via <code>uaiRowClick</code>: {lastClicked}
        </UaiTypo>
      )}
    </div>
  );
};

const SelectionTable = ({ bulk }) => {
  const [selected, setSelected] = useState([1, 2]);
  const all = selected.length === ROWS.length;
  const toggle = (id) => setSelected((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));
  const toggleAll = () => setSelected(all ? [] : ROWS.map((row) => row.id));

  return (
    <UaiTable columns={COLUMNS} label="Usuários com seleção">
      <UaiTableHeader>
        <UaiTableRow>
          <UaiTableTh justifyContent="center">
            <UaiCheckbox
              aria-label="Selecionar todos"
              checked={all}
              indeterminate={!all && selected.length > 0}
              onUaiChange={toggleAll}
            />
          </UaiTableTh>
          <UaiTableTh>Título</UaiTableTh>
          <UaiTableTh>Criado em</UaiTableTh>
          <UaiTableTh>Atualizado em</UaiTableTh>
          <UaiTableTh>Status</UaiTableTh>
          <UaiTableTh />
        </UaiTableRow>
        {bulk && selected.length > 0 && (
          <UaiTableRow variant="bar">
            <UaiTypo tag="span" variant="body-base" margin={false} style={{ flex: 1 }}>
              {selected.length} {selected.length === 1 ? 'item selecionado' : 'itens selecionados'}
            </UaiTypo>
            <UaiIconButton variant="ghost" color="content" size="short" icon="lock" aria-label="Bloquear" />
            <UaiIconButton
              variant="ghost"
              color="content"
              size="short"
              icon="trash"
              aria-label="Excluir selecionados"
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
            onUaiRowClick={() => console.log('Linha clicada:', row.name)}
          >
            <UaiTableCell justifyContent="center">
              <UaiCheckbox
                aria-label={`Selecionar ${row.name}`}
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
                aria-label={`Mais opções de ${row.name}`}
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

const COMPLETE_ROWS = [
  { id: 1, name: 'Atendimento principal', created: '07/12/2026, 11:30', status: 'success', label: 'Ativo', total: 12480 },
  { id: 2, name: 'Fluxo pós-venda', created: '06/12/2026, 18:15', status: 'warning', label: 'Em revisão', total: 4310 },
  { id: 3, name: 'Triagem WhatsApp', created: '04/12/2026, 09:40', status: 'disabled', label: 'Pausado', total: 895 },
  { id: 4, name: 'Campanha NPS Q4', created: '01/12/2026, 16:05', status: 'info', label: 'Publicado', total: 29104 },
  { id: 5, name: 'Boas-vindas Onboarding', created: '28/11/2026, 14:20', status: 'success', label: 'Ativo', total: 11540 },
  { id: 6, name: 'Suporte Desk N2', created: '25/11/2026, 10:00', status: 'danger', label: 'Erro', total: 312 },
];

const CompleteTableDemo = ({ columns }) => {
  const [selected, setSelected] = useState([1]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState({ key: 'name', direction: 'ascending' });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const filtered = COMPLETE_ROWS.filter((row) => row.name.toLowerCase().includes(search.toLowerCase()));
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
    <UaiTable columns={columns} label="Tabela completa com filtros e paginação">
      <div slot="toolbar" style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-xs)', width: '100%' }}>
        <div style={{ width: 'var(--uai-width-tooltip)' }}>
          <UaiInput
            placeholder="Buscar fluxo..."
            icon="search"
            value={search}
            onUaiInput={(e) => {
              setSearch(e.target?.value || '');
              setPage(1);
            }}
          />
        </div>
        <UaiButton variant="outline" color="primary" icon="filter">
          Filtrar
        </UaiButton>
      </div>

      <UaiTableHeader>
        <UaiTableRow>
          <UaiTableTh sticky="left" justifyContent="center">
            <UaiCheckbox
              aria-label="Selecionar todos"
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
            Nome
          </UaiTableTh>
          <UaiTableTh>Atualizado em</UaiTableTh>
          <UaiTableTh>Status</UaiTableTh>
          <UaiTableTh
            sortable
            justifyContent="right"
            sortDirection={sort.key === 'total' ? sort.direction : 'none'}
            onUaiTableSort={(e) => setSort({ key: 'total', direction: e.detail })}
          >
            Conversas
          </UaiTableTh>
          <UaiTableTh sticky="right" />
        </UaiTableRow>
        {selected.length > 0 && (
          <UaiTableRow variant="bar">
            <UaiTypo tag="span" variant="body-base" margin={false} style={{ flex: 1 }}>
              {selected.length} {selected.length === 1 ? 'item selecionado' : 'itens selecionados'}
            </UaiTypo>
            <UaiIconButton variant="ghost" color="content" size="short" icon="download" aria-label="Exportar" />
            <UaiIconButton variant="ghost" color="content" size="short" icon="copy" aria-label="Duplicar" />
            <UaiIconButton
              variant="ghost"
              color="content"
              size="short"
              icon="trash"
              aria-label="Excluir selecionados"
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
            onUaiRowClick={() => console.log('Abrir detalhes:', row.name)}
          >
            <UaiTableCell sticky="left" justifyContent="center">
              <UaiCheckbox
                aria-label={`Selecionar ${row.name}`}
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
            <UaiTableCell justifyContent="right">{row.total.toLocaleString('pt-BR')}</UaiTableCell>
            <UaiTableCell sticky="right" justifyContent="center">
              <UaiIconButton
                variant="ghost"
                color="content"
                size="short"
                icon="more-options-vertical"
                aria-label={`Mais opções de ${row.name}`}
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

export const LargeDensity = () => (
  <UaiTable columns="2fr 2fr 1fr" size="large" label="Tabela em densidade large">
    <UaiTableHeader>
      <UaiTableRow>
        <UaiTableTh>Nome</UaiTableTh>
        <UaiTableTh>Criado em</UaiTableTh>
        <UaiTableTh justifyContent="right">Itens</UaiTableTh>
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
