import React from 'react';
import { UaiButton, UaiButtonGroup, UaiThemeProvider, UaiTypo } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-button-group.mdx';

const COPY = {
  en: {
    alignLeft: 'Align left',
    alignCenter: 'Center',
    alignRight: 'Align right',
    period: 'Period',
    day: 'Day',
    week: 'Week',
    month: 'Month',
    none: 'none',
    selectedPeriod: 'Selected period:',
    chart: 'Chart',
    bars: 'Bars',
    lines: 'Lines',
    pie: 'Pie',
    actions: 'Actions',
    exportAction: 'Export',
    shareAction: 'Share',
    moreAction: 'More',
    rowAlignment: 'Row alignment',
    columnAlignment: 'Column alignment',
    alignment: 'Alignment',
    sizePrefix: 'Size',
    colorPrefix: 'Color',
    filters: 'Filters',
    today: 'Today',
    unread: 'Unread',
    withAlert: 'With alert',
    selectThird: 'Select the third',
  },
  'pt-BR': {
    alignLeft: 'Alinhar à esquerda',
    alignCenter: 'Centralizar',
    alignRight: 'Alinhar à direita',
    period: 'Período',
    day: 'Dia',
    week: 'Semana',
    month: 'Mês',
    none: 'nenhum',
    selectedPeriod: 'Período selecionado:',
    chart: 'Gráfico',
    bars: 'Barras',
    lines: 'Linhas',
    pie: 'Pizza',
    actions: 'Ações',
    exportAction: 'Exportar',
    shareAction: 'Compartilhar',
    moreAction: 'Mais',
    rowAlignment: 'Alinhamento em linha',
    columnAlignment: 'Alinhamento em coluna',
    alignment: 'Alinhamento',
    sizePrefix: 'Tamanho',
    colorPrefix: 'Cor',
    filters: 'Filtros',
    today: 'Hoje',
    unread: 'Não lidas',
    withAlert: 'Com alerta',
    selectThird: 'Selecionar o terceiro',
  },
  es: {
    alignLeft: 'Alinear a la izquierda',
    alignCenter: 'Centrar',
    alignRight: 'Alinear a la derecha',
    period: 'Período',
    day: 'Día',
    week: 'Semana',
    month: 'Mes',
    none: 'ninguno',
    selectedPeriod: 'Período seleccionado:',
    chart: 'Gráfico',
    bars: 'Barras',
    lines: 'Líneas',
    pie: 'Pastel',
    actions: 'Acciones',
    exportAction: 'Exportar',
    shareAction: 'Compartir',
    moreAction: 'Más',
    rowAlignment: 'Alineación en fila',
    columnAlignment: 'Alineación en columna',
    alignment: 'Alineación',
    sizePrefix: 'Tamaño',
    colorPrefix: 'Color',
    filters: 'Filtros',
    today: 'Hoy',
    unread: 'No leídos',
    withAlert: 'Con alerta',
    selectThird: 'Seleccionar el tercero',
  },
};

export default {
  id: 'uai-components-button-group',
  title: 'Components/Actions/Button Group',
  component: UaiButtonGroup,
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

const IconButtons = ({ locale }) => {
  const alignments = [
    ['align-left', translate(COPY, 'alignLeft', locale)],
    ['align-center', translate(COPY, 'alignCenter', locale)],
    ['align-right', translate(COPY, 'alignRight', locale)],
  ];
  return alignments.map(([icon, label]) => <UaiButton key={icon} id={icon} iconLeft={icon} aria-label={label} />);
};

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)', alignItems: 'flex-start' };

export const Usage = () => {
  const locale = useStorybookLocale();
  const [selectedIndex, setSelectedIndex] = React.useState(1);
  const periods = [
    translate(COPY, 'day', locale),
    translate(COPY, 'week', locale),
    translate(COPY, 'month', locale),
  ];
  const periodLabel = selectedIndex === null ? translate(COPY, 'none', locale) : periods[selectedIndex];
  return (
    <div style={column}>
      <UaiButtonGroup
        label={translate(COPY, 'period', locale)}
        onUaiButtonSelected={(event) => setSelectedIndex(event.detail.active ? event.detail.index : null)}
      >
        {periods.map((item, index) => (
          <UaiButton key={index} id={`period-${index}`}>
            {item}
          </UaiButton>
        ))}
      </UaiButtonGroup>
      <UaiTypo variant="body-base">{`${translate(COPY, 'selectedPeriod', locale)} ${periodLabel}`}</UaiTypo>
    </div>
  );
};

export const Playground = (args) => {
  const locale = useStorybookLocale();
  return (
    <UaiButtonGroup {...args}>
      <IconButtons locale={locale} />
    </UaiButtonGroup>
  );
};
Playground.args = { size: 'medium', color: 'primary', direction: 'row', multiple: false, label: 'Alignment' };
Playground.argTypes = {
  size: {
    options: ['compact', 'short', 'medium', 'large'],
    control: 'select',
    table: { defaultValue: { summary: 'medium' } },
  },
  color: {
    options: ['primary', 'content', 'positive', 'negative'],
    control: 'select',
    table: { defaultValue: { summary: 'primary' } },
  },
  direction: { options: ['row', 'column'], control: 'select', table: { defaultValue: { summary: 'row' } } },
  multiple: { control: 'boolean', table: { defaultValue: { summary: 'false' } } },
};

export const WithLabels = () => {
  const locale = useStorybookLocale();
  return (
    <UaiButtonGroup label={translate(COPY, 'chart', locale)}>
      <UaiButton iconLeft="chart-bar">{translate(COPY, 'bars', locale)}</UaiButton>
      <UaiButton iconLeft="chart-line">{translate(COPY, 'lines', locale)}</UaiButton>
      <UaiButton iconLeft="chart-pizza">{translate(COPY, 'pie', locale)}</UaiButton>
    </UaiButtonGroup>
  );
};

// Items with a trailing icon, for actions that open a menu.
export const WithMenuIcons = () => {
  const locale = useStorybookLocale();
  const actions = [
    translate(COPY, 'exportAction', locale),
    translate(COPY, 'shareAction', locale),
    translate(COPY, 'moreAction', locale),
  ];
  return (
    <UaiButtonGroup label={translate(COPY, 'actions', locale)}>
      {actions.map((item) => (
        <UaiButton key={item} iconRight="arrow-down">
          {item}
        </UaiButton>
      ))}
    </UaiButtonGroup>
  );
};

export const Directions = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ display: 'flex', gap: 'var(--uai-spacing-xl)', alignItems: 'flex-start' }}>
      <UaiButtonGroup label={translate(COPY, 'rowAlignment', locale)}>
        <IconButtons locale={locale} />
      </UaiButtonGroup>
      <UaiButtonGroup label={translate(COPY, 'columnAlignment', locale)} direction="column">
        <IconButtons locale={locale} />
      </UaiButtonGroup>
    </div>
  );
};

export const SizesAndColors = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      {['compact', 'short', 'medium', 'large'].map((size) => (
        <UaiButtonGroup key={size} label={`${translate(COPY, 'sizePrefix', locale)} ${size}`} size={size}>
          <IconButtons locale={locale} />
        </UaiButtonGroup>
      ))}
      {['primary', 'content', 'positive', 'negative'].map((color) => (
        <UaiButtonGroup key={color} label={`${translate(COPY, 'colorPrefix', locale)} ${color}`} color={color}>
          <IconButtons locale={locale} />
        </UaiButtonGroup>
      ))}
    </div>
  );
};

// One button selected on load, for the visual regression tests.
export const Selected = () => {
  const locale = useStorybookLocale();
  const ref = React.useRef(null);
  React.useEffect(() => {
    ref.current?.componentOnReady?.().then(() => ref.current.activateButton(1));
  }, []);
  return (
    <div style={column}>
      <UaiButtonGroup ref={ref} label={translate(COPY, 'alignment', locale)}>
        <IconButtons locale={locale} />
      </UaiButtonGroup>
      <UaiButtonGroup label={translate(COPY, 'columnAlignment', locale)} direction="column">
        <IconButtons locale={locale} />
      </UaiButtonGroup>
    </div>
  );
};

export const Multiple = () => {
  const locale = useStorybookLocale();
  return (
    <UaiButtonGroup label={translate(COPY, 'filters', locale)} multiple>
      <UaiButton iconLeft="calendar">{translate(COPY, 'today', locale)}</UaiButton>
      <UaiButton iconLeft="email">{translate(COPY, 'unread', locale)}</UaiButton>
      <UaiButton iconLeft="bell">{translate(COPY, 'withAlert', locale)}</UaiButton>
    </UaiButtonGroup>
  );
};

export const Methods = () => {
  const locale = useStorybookLocale();
  const ref = React.useRef(null);
  return (
    <div style={column}>
      <UaiButton variant="text" onClick={() => ref.current?.activateButton(2)}>
        {translate(COPY, 'selectThird', locale)}
      </UaiButton>
      <UaiButtonGroup ref={ref} label={translate(COPY, 'alignment', locale)}>
        <IconButtons locale={locale} />
      </UaiButtonGroup>
    </div>
  );
};
