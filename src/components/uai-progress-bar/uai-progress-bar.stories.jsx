import React from 'react';
import { UaiProgressBar, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-progress-bar.mdx';

const COPY = {
  en: {
    recoveredCartsProgress: 'Recovered carts progress',
  },
  'pt-BR': {
    recoveredCartsProgress: 'Progresso de carrinhos recuperados',
  },
  es: {
    recoveredCartsProgress: 'Progreso de carritos recuperados',
  },
};

export default {
  id: 'uai-components-progress-bar',
  title: 'Components/Feedback/Progress Bar',
  component: UaiProgressBar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div
          style={{
            padding: 'var(--uai-spacing-md)',
            backgroundColor: 'var(--uai-surface-paper)',
            maxWidth: 'var(--uai-width-panel)',
          }}
        >
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
  argTypes: {
    percent: { control: { type: 'range', min: 0, max: 100, step: 1 }, description: 'Percentage clamped between 0 and 100.' },
    text: { control: 'text', description: 'Complementary label displayed alongside the bar.' },
  },
};

export const Playground = (args) => <UaiProgressBar {...args} />;
Playground.args = {
  percent: 64,
  text: '64% of monthly quota used',
};

export const WithoutText = () => {
  const locale = useStorybookLocale();
  return <UaiProgressBar percent={68} aria-label={translate(COPY, 'recoveredCartsProgress', locale)} />;
};
