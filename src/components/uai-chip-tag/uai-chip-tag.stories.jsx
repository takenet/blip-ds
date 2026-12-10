import React from 'react';
import { UaiChipTag, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import DocumentationTemplate from './uai-chip-tag.mdx';

const COLORS = ['system', 'info', 'success', 'warning', 'danger', 'disabled'];

export default {
  title: 'UAI Components/Chip Tag',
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
  },
};

export const Playground = (args) => <UaiChipTag {...args}>Texto</UaiChipTag>;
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
