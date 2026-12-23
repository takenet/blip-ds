import React from 'react';
import { UaiChipTag, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-chip-tag.mdx';

const COPY = {
  en: {
    text: 'Label',
    disabled: 'disabled',
    link: 'link',
  },
  'pt-BR': {
    text: 'Texto',
    disabled: 'desabilitado',
    link: 'link',
  },
  es: {
    text: 'Texto',
    disabled: 'deshabilitado',
    link: 'enlace',
  },
};

const COLORS = ['system', 'info', 'success', 'warning', 'danger', 'disabled'];

export default {
  id: 'uai-components-chip-tag',
  title: 'Components/Visual Elements/Chip Tag',
  component: UaiChipTag,
  tags: ['autodocs'],
  parameters: { docs: { page: DocumentationTemplate } },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div style={{ padding: 'var(--uai-spacing-xl)' }}>
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
  argTypes: {
    color: { options: COLORS, control: 'select' },
    variant: { options: ['filled', 'outline'], control: 'select' },
    size: { options: ['sm', 'md'], control: 'select' },
    icon: { control: 'text' },
    clickable: { control: 'boolean' },
    disabled: { control: 'boolean' },
    href: { control: 'text' },
  },
};

export const Playground = (args) => {
  const locale = useStorybookLocale();
  return <UaiChipTag {...args}>{translate(COPY, 'text', locale)}</UaiChipTag>;
};
Playground.args = { color: 'system', variant: 'filled', size: 'sm', icon: 'info' };

export const VariantsAndSizes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
    {['filled', 'outline'].map((variant) =>
      ['sm', 'md'].map((size) => (
        <div
          key={`${variant}-${size}`}
          style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--uai-spacing-md)' }}
        >
          {COLORS.map((color) => (
            <UaiChipTag key={`${variant}-${size}-${color}`} color={color} variant={variant} size={size} icon="info">
              {`${color} · ${size}`}
            </UaiChipTag>
          ))}
        </div>
      )),
    )}
  </div>
);

export const Colors = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--uai-spacing-md)' }}>
    {COLORS.map((color) => (
      <UaiChipTag key={color} color={color} icon="info">
        {color}
      </UaiChipTag>
    ))}
  </div>
);

export const WithoutIcon = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--uai-spacing-md)' }}>
    {COLORS.map((color) => (
      <UaiChipTag key={color} color={color}>
        {color}
      </UaiChipTag>
    ))}
  </div>
);

const CLICKABLE_COLORS = ['system', 'outline', 'info', 'success', 'warning', 'danger'];

/** The clickable chip: an action that leads to what it names (a native button; with href, a link). Hover, press and focus by token. */
export const Clickable = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--uai-spacing-md)' }}>
        {CLICKABLE_COLORS.map((color) => (
          <UaiChipTag key={color} clickable color={color} icon="arrow-right" onUaiClick={() => undefined}>
            {`→ ${color}`}
          </UaiChipTag>
        ))}
        <UaiChipTag clickable disabled icon="arrow-right">
          {`→ ${translate(COPY, 'disabled', locale)}`}
        </UaiChipTag>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--uai-spacing-md)' }}>
        <UaiChipTag href="#journey" icon="arrow-right">
          {`→ ${translate(COPY, 'link', locale)}`}
        </UaiChipTag>
        <UaiChipTag clickable variant="outline" color="success" size="md" icon="arrow-right">
          → outline md
        </UaiChipTag>
      </div>
    </div>
  );
};
