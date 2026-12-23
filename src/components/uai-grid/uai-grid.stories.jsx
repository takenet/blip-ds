import React from 'react';
import DocumentationTemplate from './uai-grid.mdx';
import { UaiGrid, UaiCard, UaiTypo } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';

const COPY = {
  en: {
    investments: 'Investments',
    engagedLeads: 'Engaged Leads',
    ads: 'Ads',
    broadcasts: 'Broadcasts',
    newBlock: 'New block',
  },
  'pt-BR': {
    investments: 'Investimentos',
    engagedLeads: 'Leads Engajados',
    ads: 'Anúncios',
    broadcasts: 'Disparos',
    newBlock: 'Novo bloco',
  },
  es: {
    investments: 'Inversiones',
    engagedLeads: 'Leads comprometidos',
    ads: 'Anuncios',
    broadcasts: 'Envíos',
    newBlock: 'Nuevo bloque',
  },
};

export default {
  id: 'uai-components-grid',
  title: 'Components/Layout/Grid',
  component: UaiGrid,
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
};

const cellStyle = {
  alignItems: 'center',
  boxSizing: 'border-box',
  display: 'flex',
  justifyContent: 'center',
  padding: 'var(--uai-spacing-md)',
  width: '100%',
};

const spans = ['unset', 'auto', ...Array.from({ length: 12 }, (_, index) => String(index + 1))];
const spacing = ['none', 'half', ...Array.from({ length: 12 }, (_, index) => String(index + 1))];
const directionalSpacing = [
  ...spacing,
  ...['l', 'r', 't', 'b', 'x', 'y'].flatMap((side) => spacing.map((value) => `${side}-${value}`)),
];
const backgrounds = [
  'unset',
  '$color-brand', '$color-primary', '$color-secondary',
  '$color-surface-0', '$color-surface-1', '$color-surface-2', '$color-surface-3', '$color-surface-4',
  '$color-surface-positive', '$color-surface-negative', '$color-surface-primary',
  '$color-content-default', '$color-content-disable', '$color-content-ghost', '$color-content-bright', '$color-content-din',
  '$color-border-1', '$color-border-2', '$color-border-3',
  '$color-info', '$color-system', '$color-focus', '$color-success', '$color-warning', '$color-error', '$color-delete',
  '$color-shadow-0', '$color-shadow-1', '$color-hover', '$color-pressed', '$color-positive', '$color-negative',
];

const columnControl = (description) => ({
  description,
  type: { name: 'string', required: false },
  options: spans,
  mapping: { unset: undefined },
  control: { type: 'select', labels: { unset: 'Unset' } },
  table: { category: 'Items' },
});

/**
 * Adjust the container and items. Spans and offsets are applied to each sample item.
 */
export const Playground = ({
  itemCount,
  xxs, xs, sm, md, lg, xg,
  xxsOffset, xsOffset, smOffset, mdOffset, lgOffset, xgOffset,
  ...containerProps
}) => {
  const itemProps = { xxs, xs, sm, md, lg, xg, xxsOffset, xsOffset, smOffset, mdOffset, lgOffset, xgOffset };

  return (
    <div style={{ width: '100%' }}>
      <UaiGrid {...containerProps}>
        {Array.from({ length: itemCount }, (_, index) => (
          <UaiGrid key={index} {...itemProps}>
            <div style={{ ...cellStyle, backgroundColor: 'var(--uai-surface-contrast)', color: 'var(--uai-content-primary)' }}>
              Item {index + 1}
            </div>
          </UaiGrid>
        ))}
      </UaiGrid>
    </div>
  );
};

Playground.args = {
  itemCount: 3,
  container: true,
  containerFluid: false,
  direction: 'row',
  flexWrap: 'wrap',
  justifyContent: 'flex-start',
  alignItems: 'stretch',
  height: 'auto',
  gap: 'none',
  padding: 'none',
  margin: 'none',
  bgColor: '$color-surface-1',
  xxs: '3',
  xs: 'unset',
  sm: 'unset',
  md: 'unset',
  lg: 'unset',
  xg: 'unset',
  xxsOffset: 'unset',
  xsOffset: 'unset',
  smOffset: 'unset',
  mdOffset: 'unset',
  lgOffset: 'unset',
  xgOffset: 'unset',
};

Playground.argTypes = {
  itemCount: {
    description: 'Number of items in this example. Not a component property.',
    control: { type: 'number', min: 1, max: 12, step: 1 },
    table: { category: 'Example' },
  },
  container: {
    description: 'Centers and constrains width to the width/content token. Turn off to test containerFluid.',
    control: 'boolean',
    table: { category: 'Container' },
  },
  containerFluid: {
    description: 'Uses the fluid container. Turn off container when using this option.',
    control: 'boolean',
    table: { category: 'Container' },
  },
  direction: {
    description: 'Main axis direction.',
    options: ['row', 'row-reverse', 'column', 'column-reverse'],
    control: 'select',
    table: { category: 'Container' },
  },
  flexWrap: {
    description: 'Wrapping behavior when items overflow a row.',
    options: ['unset', 'wrap', 'wrap-reverse'],
    mapping: { unset: undefined },
    control: { type: 'select', labels: { unset: 'Unset' } },
    table: { category: 'Container' },
  },
  justifyContent: {
    description: 'Distribution of items along the main axis.',
    options: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly', 'stretch'],
    control: 'select',
    table: { category: 'Container' },
  },
  alignItems: {
    description: 'Alignment of items along the cross axis.',
    options: ['flex-start', 'center', 'flex-end', 'stretch', 'baseline'],
    control: 'select',
    table: { category: 'Container' },
  },
  height: {
    description: 'CSS height of the container. Set a height to observe vertical alignment.',
    type: { name: 'string', required: false },
    control: 'text',
    table: { category: 'Container' },
  },
  gap: {
    description: 'Additional spacing between items. May cause wrapping even when spans sum to 12.',
    options: spacing,
    control: 'select',
    table: { category: 'Container' },
  },
  padding: {
    description: 'Internal padding of the container. Accepts a single value or space-separated list such as `t-2 x-3`. On conflict, side overrides axis, and axis overrides all sides.',
    options: directionalSpacing,
    control: 'text',
    table: { category: 'Container' },
  },
  margin: {
    description: 'External margin of the container. Accepts a single value or space-separated list such as `t-2 x-auto`. On conflict, side overrides axis, and axis overrides all sides.',
    options: directionalSpacing.filter((value) => value !== 'b-12'),
    control: 'text',
    table: { category: 'Container' },
  },
  bgColor: {
    description: 'BDS-compatible color name mapped to a UAI token.',
    options: backgrounds,
    mapping: { unset: undefined },
    control: { type: 'select', labels: { unset: 'No color' } },
    table: { category: 'Container' },
  },
  xxs: columnControl('Base column span for each item in a 12-column grid.'),
  xs: columnControl('Column span for each item from breakpoint xs upwards.'),
  sm: columnControl('Column span for each item from breakpoint sm upwards.'),
  md: columnControl('Column span for each item from breakpoint md upwards.'),
  lg: columnControl('Column span for each item from breakpoint lg upwards.'),
  xg: columnControl('Column span for each item from breakpoint xg upwards.'),
  xxsOffset: columnControl('Base left offset for each item.'),
  xsOffset: columnControl('Left offset from breakpoint xs upwards.'),
  smOffset: columnControl('Left offset from breakpoint sm upwards.'),
  mdOffset: columnControl('Left offset from breakpoint md upwards.'),
  lgOffset: columnControl('Left offset from breakpoint lg upwards.'),
  xgOffset: columnControl('Left offset from breakpoint xg upwards.'),
};

export const EqualColumns = () => (
  <UaiGrid container flexWrap="wrap">
    <UaiGrid xxs="4" bgColor="$color-surface-2">
      <div style={cellStyle}>Column 1</div>
    </UaiGrid>
    <UaiGrid xxs="4" bgColor="$color-surface-2">
      <div style={cellStyle}>Column 2</div>
    </UaiGrid>
    <UaiGrid xxs="4" bgColor="$color-surface-2">
      <div style={cellStyle}>Column 3</div>
    </UaiGrid>
  </UaiGrid>
);

export const ResponsiveColumns = () => (
  <UaiGrid container flexWrap="wrap">
    <UaiGrid xxs="12" md="4" bgColor="$color-surface-2">
      <div style={cellStyle}>Column 1 · xxs=12 / md=4</div>
    </UaiGrid>
    <UaiGrid xxs="12" md="4" bgColor="$color-surface-2">
      <div style={cellStyle}>Column 2 · xxs=12 / md=4</div>
    </UaiGrid>
    <UaiGrid xxs="12" md="4" bgColor="$color-surface-2">
      <div style={cellStyle}>Column 3 · xxs=12 / md=4</div>
    </UaiGrid>
  </UaiGrid>
);

export const NestedGrid = () => (
  <UaiGrid container flexWrap="wrap">
    <UaiGrid xxs="8" flexWrap="wrap" bgColor="$color-surface-1">
      <UaiGrid xxs="6" bgColor="$color-surface-2">
        <div style={cellStyle}>Nested column A</div>
      </UaiGrid>
      <UaiGrid xxs="6" bgColor="$color-surface-2">
        <div style={cellStyle}>Nested column B</div>
      </UaiGrid>
    </UaiGrid>
    <UaiGrid xxs="4" bgColor="$color-surface-1">
      <div style={cellStyle}>Aside</div>
    </UaiGrid>
  </UaiGrid>
);

export const FluidContainer = () => (
  <UaiGrid containerFluid flexWrap="wrap">
    <UaiGrid xxs="4" bgColor="$color-surface-2">
      <div style={cellStyle}>1/3</div>
    </UaiGrid>
    <UaiGrid xxs="4" bgColor="$color-surface-2">
      <div style={cellStyle}>1/3</div>
    </UaiGrid>
    <UaiGrid xxs="4" bgColor="$color-surface-2">
      <div style={cellStyle}>1/3</div>
    </UaiGrid>
  </UaiGrid>
);

export const DraggableRows = () => {
  const locale = useStorybookLocale();
  const [rows, setRows] = React.useState([
    { id: 'row-1', items: [{ key: 'investments' }, { key: 'engagedLeads' }, { text: 'ROAS' }] },
    { id: 'row-2', items: [{ key: 'ads' }, { key: 'broadcasts' }] },
  ]);

  const handleReorder = (ev) => {
    const { fromIndex, toIndex } = ev.detail;
    setRows((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const handleAdd = (rowId) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === rowId && row.items.length < 4
          ? { ...row, items: [...row.items, { key: 'newBlock', num: row.items.length + 1 }] }
          : row,
      ),
    );
  };

  return (
    <div style={{ padding: 'var(--uai-spacing-xl) var(--uai-spacing-6xl)' }}>
      <UaiGrid direction="column" gap="2" sortable controlledReorder onUaiReorder={handleReorder}>
        {rows.map((row) => (
          <UaiGrid
            key={row.id}
            type="draggable"
            gap="2"
            maxItems={4}
            onUaiAddClick={() => handleAdd(row.id)}
          >
            {row.items.map((item, idx) => {
              const label = item.text || (item.num ? `${translate(COPY, item.key, locale)} ${item.num}` : translate(COPY, item.key, locale));
              return (
                <UaiCard key={`${row.id}-${idx}`} heading={label} clickable>
                  <UaiTypo variant="heading-xl" bold="semibold" margin={false}>
                    1.284
                  </UaiTypo>
                </UaiCard>
              );
            })}
          </UaiGrid>
        ))}
      </UaiGrid>
    </div>
  );
};
