import React, { useEffect, useRef, useState } from 'react';
import DocumentationTemplate from './uai-filter-bar.mdx';
import { UaiFilterBar } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';

const COPY = {
  en: {
    campaign: 'Campaign',
    searchCampaign: 'Search campaign',
    cartReactivation: 'Cart reactivation',
    launch2026: '2026 Launch',
    loyaltyCoupon: 'Loyalty coupon',
    channel: 'Channel',
    searchByCampaign: 'Search by campaign',
    noActiveFilters: 'No active filters',
  },
  'pt-BR': {
    campaign: 'Campanha',
    searchCampaign: 'Buscar campanha',
    cartReactivation: 'Reativação de carrinho',
    launch2026: 'Lançamento 2026',
    loyaltyCoupon: 'Cupom fidelização',
    channel: 'Canal',
    searchByCampaign: 'Buscar por campanha',
    noActiveFilters: 'Sem filtros ativos',
  },
  es: {
    campaign: 'Campaña',
    searchCampaign: 'Buscar campaña',
    cartReactivation: 'Reactivación de carrito',
    launch2026: 'Lanzamiento 2026',
    loyaltyCoupon: 'Cupón de fidelización',
    channel: 'Canal',
    searchByCampaign: 'Buscar por campaña',
    noActiveFilters: 'Sin filtros activos',
  },
};

const getCategories = (locale) => [
  {
    id: 'campaign',
    label: translate(COPY, 'campaign', locale),
    search: true,
    searchPlaceholder: translate(COPY, 'searchCampaign', locale),
    options: [
      'Black Friday Wpp',
      translate(COPY, 'cartReactivation', locale),
      translate(COPY, 'launch2026', locale),
      translate(COPY, 'loyaltyCoupon', locale),
    ],
  },
  {
    id: 'channel',
    label: translate(COPY, 'channel', locale),
    options: ['WhatsApp', 'Instagram', 'Webchat'],
  },
];

export default {
  id: 'uai-components-filter-bar',
  title: 'Patterns & Snippets/Filter Bar',
  component: UaiFilterBar,
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
};

export const Playground = (args) => {
  const locale = useStorybookLocale();
  return <UaiFilterBar {...args} categories={getCategories(locale)} />;
};

Playground.args = {
  selectedPeriod: '7d',
  searchValue: '',
  searchPlaceholder: 'Search metrics or campaigns',
  showPeriods: true,
  showSearch: true,
  showFilterButton: true,
  language: 'en_US',
};

Playground.argTypes = {
  selectedPeriod: {
    options: ['custom', 'yesterday', 'today', '7d', '15d', '30d'],
    control: 'select',
  },
  searchValue: { control: 'text' },
  searchPlaceholder: { control: 'text' },
  showPeriods: { control: 'boolean' },
  showSearch: { control: 'boolean' },
  showFilterButton: { control: 'boolean' },
  language: {
    options: ['pt_BR', 'en_US', 'es_ES'],
    control: 'select',
  },
};

export const Usage = () => {
  const locale = useStorybookLocale();
  const [period, setPeriod] = useState('7d');
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ channel: ['WhatsApp'] });

  return (
    <UaiFilterBar
      selectedPeriod={period}
      searchValue={search}
      searchPlaceholder={translate(COPY, 'searchByCampaign', locale)}
      categories={getCategories(locale)}
      appliedFilters={filters}
      onUaiPeriodChange={(ev) => setPeriod(ev.detail.id)}
      onUaiSearchChange={(ev) => setSearch(ev.detail.value)}
      onUaiFilterChange={(ev) => setFilters(ev.detail.filters)}
    />
  );
};

Usage.parameters = {
  docs: {
    source: {
      code: `const [period, setPeriod] = useState('7d');
const [search, setSearch] = useState('');
const [filters, setFilters] = useState({ channel: ['WhatsApp'] });

<UaiFilterBar
  selectedPeriod={period}
  searchValue={search}
  searchPlaceholder="Search by campaign"
  categories={categories}
  appliedFilters={filters}
  onUaiPeriodChange={(ev) => setPeriod(ev.detail.id)}
  onUaiSearchChange={(ev) => setSearch(ev.detail.value)}
  onUaiFilterChange={(ev) => setFilters(ev.detail.filters)}
/>`,
    },
  },
};

export const States = () => {
  const locale = useStorybookLocale();
  const categories = getCategories(locale);
  return (
    <div style={{ display: 'grid', gap: 'var(--uai-spacing-md)', width: '100%' }}>
      <UaiFilterBar
        selectedPeriod="today"
        searchPlaceholder={translate(COPY, 'noActiveFilters', locale)}
        categories={categories}
      />
      <UaiFilterBar
        selectedPeriod="30d"
        searchValue="Black Friday"
        categories={categories}
        appliedFilters={{
          campaign: ['Black Friday Wpp', translate(COPY, 'launch2026', locale)],
          channel: ['WhatsApp'],
        }}
      />
    </div>
  );
};

// Opened on the options of a category, to show the checkboxes. The docs page does not render it, so it never opens
// over the docs.
export const OptionsOpened = () => {
  const locale = useStorybookLocale();
  const ref = useRef(null);
  useEffect(() => {
    let active = true;
    const openOptions = async () => {
      const element = ref.current;
      await element?.componentOnReady?.();
      if (!active || !element) return;
      await element.open();
      requestAnimationFrame(() => element.shadowRoot.querySelector('.filter-panel__category-row')?.click());
    };
    openOptions();
    return () => {
      active = false;
    };
  }, [locale]);
  return (
    <div style={{ minHeight: 'calc(var(--uai-width-panel) * 2)' }}>
      <UaiFilterBar
        ref={ref}
        selectedPeriod="7d"
        categories={getCategories(locale)}
        appliedFilters={{ campaign: ['Black Friday Wpp'] }}
      />
    </div>
  );
};
