import React, { useState } from 'react';
import { UaiSlider, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import DocumentationTemplate from './uai-slider.mdx';

export default {
  title: 'UAI Components/Slider',
  component: UaiSlider,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: { page: DocumentationTemplate },
  },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div
          style={{
            width: '100%',
            boxSizing: 'border-box',
            maxWidth: 'var(--uai-width-dialog)',
            paddingTop: 'var(--uai-spacing-xl)',
          }}
        >
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
};

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-xl)' };

export const Playground = (args) => <UaiSlider {...args} />;
Playground.args = {
  type: 'fill',
  min: 0,
  max: 100,
  step: 10,
  value: 50,
  markers: false,
  label: false,
  showHeader: true,
  headerLabel: 'Temperatura do modelo',
  showTooltip: false,
  disabled: false,
};
Playground.argTypes = {
  type: { control: 'select', options: ['fill', 'range', 'no-linear'] },
  min: { control: 'number' },
  max: { control: 'number' },
  step: { control: 'number' },
  markers: { control: 'boolean' },
  label: { control: 'boolean' },
  showHeader: { control: 'boolean' },
  headerLabel: { control: 'text' },
  valueText: { control: 'text' },
  showTooltip: { control: 'boolean' },
  disabled: { control: 'boolean' },
};

export const States = () => (
  <div style={column}>
    <UaiSlider type="fill" value={50} showHeader headerLabel="Padrão (fill)" showTooltip />
    <UaiSlider type="range" value={[20, 80]} showHeader headerLabel="Intervalo (range)" />
    <UaiSlider type="no-linear" value={50} step={25} markers label ariaLabel="Posição relativa" />
    <UaiSlider type="fill" value={50} disabled showHeader headerLabel="Desabilitado" />
  </div>
);

export const MarkersAndLabels = () => (
  <div style={column}>
    <UaiSlider value={50} min={0} max={100} step={25} markers label ariaLabel="Escala numérica" />
    <UaiSlider
      value={1}
      markers
      label
      showTooltip
      ariaLabel="Plano"
      dataMarkers={[
        { value: 0, name: 'Standard', tooltip: 'Plano básico' },
        { value: 1, name: 'Plus', tooltip: 'Plano intermediário' },
        { value: 2, name: 'Gold', tooltip: 'Melhor custo-benefício' },
        { value: 3, name: 'Platinum', tooltip: 'Plano completo' },
      ]}
    />
  </div>
);

export const Usage = () => {
  const [value, setValue] = useState(50);
  return (
    <UaiSlider
      type="fill"
      min={0}
      max={100}
      step={5}
      value={value}
      showHeader
      headerLabel="Temperatura"
      valueText={`${value}%`}
      showTooltip
      onUaiChange={(event) => {
        const next = typeof event.detail === 'number' ? event.detail : Number(event.detail?.name ?? value);
        setValue(next);
      }}
    />
  );
};
Usage.parameters = {
  docs: {
    source: {
      code: `const [value, setValue] = useState(50);

<UaiThemeProvider theme="light">
  <UaiSlider
    type="fill"
    min={0}
    max={100}
    step={5}
    value={value}
    showHeader
    headerLabel="Temperatura"
    valueText={\`\${value}%\`}
    showTooltip
    onUaiChange={(event) => setValue(typeof event.detail === 'number' ? event.detail : Number(event.detail?.name ?? value))}
  />
</UaiThemeProvider>`,
    },
  },
};
