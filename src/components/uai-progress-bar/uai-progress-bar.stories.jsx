import React from 'react';
import { UaiProgressBar } from '../../../blip-ds-react/dist/components';
import { withUaiTheme } from '../../../.storybook/uai-decorators';
import DocumentationTemplate from './uai-progress-bar.mdx';

export default {
  title: 'UAI Components/Progress Bar',
  component: UaiProgressBar,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      page: DocumentationTemplate,
    },
  },
  decorators: [
    withUaiTheme({
      maxWidth: 'var(--uai-width-panel)',
      style: {
        boxSizing: 'border-box',
        padding: 'var(--uai-spacing-md)',
        backgroundColor: 'var(--uai-surface-paper)',
      },
    }),
  ],
  argTypes: {
    percent: { control: { type: 'range', min: 0, max: 100, step: 1 }, description: 'Percentual limitado entre 0 e 100.' },
    text: { control: 'text', description: 'Rótulo complementar exibido junto à barra.' },
  },
};

export const Playground = (args) => <UaiProgressBar {...args} />;
Playground.args = {
  percent: 64,
  text: '64% da franquia mensal utilizada',
};

export const WithoutText = () => <UaiProgressBar percent={68} aria-label="Progresso de carrinhos recuperados" />;
