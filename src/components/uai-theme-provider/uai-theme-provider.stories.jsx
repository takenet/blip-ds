import React from 'react';
import { UaiButton, UaiThemeProvider } from '../../../blip-ds-react/dist/components';

export default {
  id: 'uai-components-theme-provider',
  title: 'Foundations/Theme Provider',
  component: UaiThemeProvider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: [
          'Theme root for UAI components. Sets `data-uai-theme` on the element itself and declares the `--uai-*` tokens from blip-tokens for its content. Does not affect layout (`display: contents`).',
          '',
          '```jsx\nimport { UaiThemeProvider } from \'blip-ds-react/dist/components\';\n\n<UaiThemeProvider theme="light">\n  <App />\n</UaiThemeProvider>;\n```',
          '',
          'Use a single provider at the application root. For an area with a different theme, such as a dark panel, nest another provider. Outside React, use the `<uai-theme-provider>` custom element.',
        ].join('\n'),
      },
    },
  },
};

/**
 * Switch the theme to preview the same components in light and dark mode. UAI components inside the provider read tokens from the selected theme.
 */
export const Playground = (args) => (
  <UaiThemeProvider {...args}>
    <div
      style={{
        display: 'flex',
        gap: 'var(--uai-spacing-md)',
        padding: 'var(--uai-spacing-lg)',
        borderRadius: 'var(--uai-radius-xl)',
        background: 'var(--uai-surface-paper)',
        color: 'var(--uai-content-primary)',
      }}
    >
      <UaiButton>Solid</UaiButton>
      <UaiButton variant="outline">Outline</UaiButton>
      <UaiButton variant="text">Text</UaiButton>
    </div>
  </UaiThemeProvider>
);

Playground.args = {
  theme: 'light',
};

Playground.argTypes = {
  theme: {
    table: { defaultValue: { summary: 'light' } },
    description: 'Theme applied to UAI components inside the provider.',
    options: ['light', 'dark'],
    control: 'select',
  },
};
